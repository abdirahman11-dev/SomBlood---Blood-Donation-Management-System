package com.somblood.service.impl;

import com.somblood.dto.DonationRequest;
import com.somblood.dto.DonationResponse;
import com.somblood.entity.*;
import com.somblood.exception.ResourceNotFoundException;
import com.somblood.mapper.DonationMapper;
import com.somblood.mapper.DonorMapper;
import com.somblood.repository.*;
import com.somblood.service.DonationService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service

@RequiredArgsConstructor
public class DonationServiceImpl implements DonationService {

    private final DonationRepository donationRepository;
    private final DonorRepository donorRepository;
    private final HospitalRepository hospitalRepository;
    private final BloodRequestRepository bloodRequestRepository;
    private final BloodInventoryRepository bloodInventoryRepository;

    @Override
    @Transactional
    public DonationResponse record(DonationRequest request) {
        Donor donor = donorRepository.findById(request.getDonorId())
                .orElseThrow(() -> new ResourceNotFoundException("Donor not found with id: " + request.getDonorId()));

        if (!DonorMapper.isEligibleToDonate(donor.getLastDonationDate())) {
            throw new IllegalStateException("Donor is not eligible to donate yet (must wait 90 days since last donation)");
        }

        Hospital hospital = hospitalRepository.findById(request.getHospitalId())
                .orElseThrow(() -> new ResourceNotFoundException("Hospital not found with id: " + request.getHospitalId()));

        BloodRequest bloodRequest = null;
        if (request.getBloodRequestId() != null) {
            bloodRequest = bloodRequestRepository.findById(request.getBloodRequestId())
                    .orElseThrow(() -> new ResourceNotFoundException(
                            "Blood request not found with id: " + request.getBloodRequestId()));
        }

        Donation donation = Donation.builder()
                .donor(donor)
                .hospital(hospital)
                .bloodRequest(bloodRequest)
                .units(request.getUnits())
                .donationDate(request.getDonationDate())
                .remarks(request.getRemarks())
                .build();

        Donation saved = donationRepository.save(donation);

        // Update donor's last donation date so the 90-day eligibility rule applies going forward
        donor.setLastDonationDate(request.getDonationDate());
        donorRepository.save(donor);

        // Increment the hospital's blood inventory for this blood type
        updateInventory(hospital, donor.getBloodType(), request.getUnits());

        return DonationMapper.toResponse(saved);
    }

    @Override
    public List<DonationResponse> getAll() {
        return donationRepository.findAll().stream().map(DonationMapper::toResponse).toList();
    }

    @Override
    public List<DonationResponse> getHistoryForDonor(Long donorId) {
        return donationRepository.findByDonorIdOrderByDonationDateDesc(donorId).stream()
                .map(DonationMapper::toResponse).toList();
    }

    private void updateInventory(Hospital hospital, BloodType bloodType, int units) {
        BloodInventory inventory = bloodInventoryRepository
                .findByHospitalIdAndBloodTypeId(hospital.getId(), bloodType.getId())
                .orElseGet(() -> BloodInventory.builder()
                        .hospital(hospital)
                        .bloodType(bloodType)
                        .availableUnits(0)
                        .build());

        inventory.setAvailableUnits(inventory.getAvailableUnits() + units);
        inventory.setLastUpdated(LocalDateTime.now());
        bloodInventoryRepository.save(inventory);
    }
}
