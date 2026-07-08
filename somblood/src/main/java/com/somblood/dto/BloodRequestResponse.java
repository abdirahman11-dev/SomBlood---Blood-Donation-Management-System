package com.somblood.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class BloodRequestResponse {
    private Long id;
    private Long hospitalId;
    private String hospitalName;
    private String bloodType;
    private Integer unitsNeeded;
    private String urgency;
    private String status;
    private LocalDateTime requestDate;
}
