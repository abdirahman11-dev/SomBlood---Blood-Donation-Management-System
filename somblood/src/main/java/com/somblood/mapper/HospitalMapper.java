package com.somblood.mapper;

import com.somblood.dto.HospitalResponse;
import com.somblood.entity.Hospital;

public class HospitalMapper {

    public static HospitalResponse toResponse(Hospital hospital) {
        return HospitalResponse.builder()
                .id(hospital.getId())
                .userId(hospital.getUser().getId())
                .name(hospital.getName())
                .email(hospital.getEmail())
                .phone(hospital.getPhone())
                .address(hospital.getAddress())
                .city(hospital.getCity().getName())
                .build();
    }
}
