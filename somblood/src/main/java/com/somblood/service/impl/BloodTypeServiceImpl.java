package com.somblood.service.impl;

import com.somblood.dto.BloodTypeDto;
import com.somblood.entity.BloodType;
import com.somblood.exception.DuplicateResourceException;
import com.somblood.exception.ResourceNotFoundException;
import com.somblood.mapper.BloodTypeMapper;
import com.somblood.repository.BloodTypeRepository;
import com.somblood.service.BloodTypeService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service

@RequiredArgsConstructor
public class BloodTypeServiceImpl implements BloodTypeService {

    private final BloodTypeRepository bloodTypeRepository;

    @Override
    public BloodTypeDto create(BloodTypeDto dto) {
        bloodTypeRepository.findByTypeIgnoreCase(dto.getType()).ifPresent(bt -> {
            throw new DuplicateResourceException("Blood type '" + dto.getType() + "' already exists");
        });
        BloodType saved = bloodTypeRepository.save(BloodType.builder().type(dto.getType()).build());
        return BloodTypeMapper.toDto(saved);
    }

    @Override
    public List<BloodTypeDto> getAll() {
        return bloodTypeRepository.findAll().stream().map(BloodTypeMapper::toDto).toList();
    }

    @Override
    public BloodTypeDto getById(Long id) {
        return BloodTypeMapper.toDto(findEntity(id));
    }

    @Override
    public BloodTypeDto update(Long id, BloodTypeDto dto) {
        BloodType bloodType = findEntity(id);
        bloodType.setType(dto.getType());
        return BloodTypeMapper.toDto(bloodTypeRepository.save(bloodType));
    }

    @Override
    public void delete(Long id) {
        bloodTypeRepository.delete(findEntity(id));
    }

    private BloodType findEntity(Long id) {
        return bloodTypeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Blood type not found with id: " + id));
    }
}
