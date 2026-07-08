package com.somblood.service.impl;

import com.somblood.dto.BloodRequestRequest;
import com.somblood.dto.BloodRequestResponse;
import com.somblood.entity.BloodRequest;
import com.somblood.entity.BloodType;
import com.somblood.entity.Hospital;
import com.somblood.entity.enums.RequestStatus;
import com.somblood.entity.enums.Urgency;
import com.somblood.exception.ResourceNotFoundException;
import com.somblood.exception.UnauthorizedException;
import com.somblood.mapper.BloodRequestMapper;
import com.somblood.repository.BloodRequestRepository;
import com.somblood.repository.BloodTypeRepository;
import com.somblood.repository.HospitalRepository;
import com.somblood.repository.UserRepository;
import com.somblood.service.BloodRequestService;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class BloodRequestServiceImpl implements BloodRequestService {

    private final BloodRequestRepository bloodRequestRepository;
    private final HospitalRepository hospitalRepository;
    private final BloodTypeRepository bloodTypeRepository;
    private final UserRepository userRepository;

    @Override
    public BloodRequestResponse create(String hospitalUserEmail, BloodRequestRequest request) {
        Hospital hospital = hospitalRepository.findByUserId(
                        userRepository.findByEmail(hospitalUserEmail)
                                .orElseThrow(() -> new ResourceNotFoundException("User not found"))
                                .getId())
                .orElseThrow(() -> new ResourceNotFoundException("No hospital profile linked to this account"));

        BloodType bloodType = findBloodType(request.getBloodTypeId());

        BloodRequest bloodRequest = BloodRequest.builder()
                .hospital(hospital)
                .bloodType(bloodType)
                .unitsNeeded(request.getUnitsNeeded())
                .urgency(Urgency.valueOf(request.getUrgency().toUpperCase()))
                .status(RequestStatus.OPEN)
                .build();

        return BloodRequestMapper.toResponse(bloodRequestRepository.save(bloodRequest));
    }

    @Override
    public List<BloodRequestResponse> getAll() {
        return bloodRequestRepository.findAll().stream().map(BloodRequestMapper::toResponse).toList();
    }

    @Override
    public List<BloodRequestResponse> getOpen() {
        return bloodRequestRepository.findByStatus(RequestStatus.OPEN).stream()
                .map(BloodRequestMapper::toResponse).toList();
    }

    @Override
    public BloodRequestResponse update(Long id, String requesterEmail, BloodRequestRequest request) {
        BloodRequest bloodRequest = findEntity(id);
        assertOwnerOrAdmin(bloodRequest, requesterEmail);

        bloodRequest.setBloodType(findBloodType(request.getBloodTypeId()));
        bloodRequest.setUnitsNeeded(request.getUnitsNeeded());
        bloodRequest.setUrgency(Urgency.valueOf(request.getUrgency().toUpperCase()));

        return BloodRequestMapper.toResponse(bloodRequestRepository.save(bloodRequest));
    }

    @Override
    public BloodRequestResponse close(Long id, String requesterEmail) {
        BloodRequest bloodRequest = findEntity(id);
        assertOwnerOrAdmin(bloodRequest, requesterEmail);
        bloodRequest.setStatus(RequestStatus.COMPLETED);
        return BloodRequestMapper.toResponse(bloodRequestRepository.save(bloodRequest));
    }

    @Override
    public void delete(Long id) {
        bloodRequestRepository.delete(findEntity(id));
    }

    private void assertOwnerOrAdmin(BloodRequest bloodRequest, String requesterEmail) {
        boolean isOwner = bloodRequest.getHospital().getUser().getEmail().equalsIgnoreCase(requesterEmail);
        boolean isAdmin = userRepository.findByEmail(requesterEmail)
                .map(u -> u.getRole().name().equals("ROLE_ADMIN"))
                .orElse(false);
        if (!isOwner && !isAdmin) {
            throw new UnauthorizedException("You can only manage requests from your own hospital");
        }
    }

    private BloodRequest findEntity(Long id) {
        return bloodRequestRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Blood request not found with id: " + id));
    }

    private BloodType findBloodType(Long id) {
        return bloodTypeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Blood type not found with id: " + id));
    }
}
