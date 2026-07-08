package com.somblood.mapper;

import com.somblood.dto.BloodRequestResponse;
import com.somblood.entity.BloodRequest;

public class BloodRequestMapper {

    public static BloodRequestResponse toResponse(BloodRequest request) {
        return BloodRequestResponse.builder()
                .id(request.getId())
                .hospitalId(request.getHospital().getId())
                .hospitalName(request.getHospital().getName())
                .bloodType(request.getBloodType().getType())
                .unitsNeeded(request.getUnitsNeeded())
                .urgency(request.getUrgency().name())
                .status(request.getStatus().name())
                .requestDate(request.getRequestDate())
                .build();
    }
}
