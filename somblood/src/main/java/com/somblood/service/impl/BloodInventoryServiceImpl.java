package com.somblood.service.impl;

import com.somblood.dto.BloodInventoryDto;
import com.somblood.entity.BloodInventory;
import com.somblood.entity.BloodType;
import com.somblood.entity.Hospital;
import com.somblood.exception.ResourceNotFoundException;
import com.somblood.mapper.BloodInventoryMapper;
import com.somblood.repository.BloodInventoryRepository;
import com.somblood.repository.BloodTypeRepository;
import com.somblood.repository.HospitalRepository;
import com.somblood.service.BloodInventoryService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class BloodInventoryServiceImpl implements BloodInventoryService {

    private final BloodInventoryRepository bloodInventoryRepository;
    private final HospitalRepository hospitalRepository;
    private final BloodTypeRepository bloodTypeRepository;

    @Override
    public BloodInventoryDto upsert(BloodInventoryDto dto) {
        Hospital hospital = hospitalRepository.findById(dto.getHospitalId())
                .orElseThrow(() -> new ResourceNotFoundException("Hospital not found with id: " + dto.getHospitalId()));
        BloodType bloodType = bloodTypeRepository.findById(dto.getBloodTypeId())
                .orElseThrow(() -> new ResourceNotFoundException("Blood type not found with id: " + dto.getBloodTypeId()));

        BloodInventory inventory = bloodInventoryRepository
                .findByHospitalIdAndBloodTypeId(hospital.getId(), bloodType.getId())
                .orElseGet(() -> BloodInventory.builder().hospital(hospital).bloodType(bloodType).build());

        inventory.setAvailableUnits(dto.getAvailableUnits());
        inventory.setLastUpdated(LocalDateTime.now());

        return BloodInventoryMapper.toDto(bloodInventoryRepository.save(inventory));
    }

    @Override
    public List<BloodInventoryDto> getByHospital(Long hospitalId) {
        return bloodInventoryRepository.findByHospitalId(hospitalId).stream()
                .map(BloodInventoryMapper::toDto).toList();
    }
}
