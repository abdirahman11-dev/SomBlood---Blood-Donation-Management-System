package com.somblood.mapper;

import com.somblood.dto.CityDto;
import com.somblood.entity.City;

public class CityMapper {

    public static CityDto toDto(City city) {
        return CityDto.builder().id(city.getId()).name(city.getName()).build();
    }

    public static City toEntity(CityDto dto) {
        return City.builder().id(dto.getId()).name(dto.getName()).build();
    }
}
