package com.somblood.mapper;

import com.somblood.dto.BloodTypeDto;
import com.somblood.entity.BloodType;

public class BloodTypeMapper {

    public static BloodTypeDto toDto(BloodType bloodType) {
        return BloodTypeDto.builder().id(bloodType.getId()).type(bloodType.getType()).build();
    }

    public static BloodType toEntity(BloodTypeDto dto) {
        return BloodType.builder().id(dto.getId()).type(dto.getType()).build();
    }
}
