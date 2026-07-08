package com.somblood.service;

import com.somblood.dto.CityDto;

import java.util.List;

public interface CityService {
    CityDto create(CityDto dto);
    List<CityDto> getAll();
    CityDto getById(Long id);
    CityDto update(Long id, CityDto dto);
    void delete(Long id);
}
