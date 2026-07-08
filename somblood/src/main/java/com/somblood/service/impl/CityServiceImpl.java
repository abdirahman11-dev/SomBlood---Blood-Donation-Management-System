package com.somblood.service.impl;

import com.somblood.dto.CityDto;
import com.somblood.entity.City;
import com.somblood.exception.DuplicateResourceException;
import com.somblood.exception.ResourceNotFoundException;
import com.somblood.mapper.CityMapper;
import com.somblood.repository.CityRepository;
import com.somblood.service.CityService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service

@RequiredArgsConstructor
public class CityServiceImpl implements CityService {

    private final CityRepository cityRepository;

    @Override
    public CityDto create(CityDto dto) {
        cityRepository.findByNameIgnoreCase(dto.getName()).ifPresent(c -> {
            throw new DuplicateResourceException("City '" + dto.getName() + "' already exists");
        });
        City saved = cityRepository.save(City.builder().name(dto.getName()).build());
        return CityMapper.toDto(saved);
    }

    @Override
    public List<CityDto> getAll() {
        return cityRepository.findAll().stream().map(CityMapper::toDto).toList();
    }

    @Override
    public CityDto getById(Long id) {
        return CityMapper.toDto(findEntity(id));
    }

    @Override
    public CityDto update(Long id, CityDto dto) {
        City city = findEntity(id);
        city.setName(dto.getName());
        return CityMapper.toDto(cityRepository.save(city));
    }

    @Override
    public void delete(Long id) {
        City city = findEntity(id);
        cityRepository.delete(city);
    }

    private City findEntity(Long id) {
        return cityRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("City not found with id: " + id));
    }
}
