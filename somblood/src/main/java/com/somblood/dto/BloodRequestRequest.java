package com.somblood.dto;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Positive;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class BloodRequestRequest {

    @NotNull(message = "Blood type is required")
    private Long bloodTypeId;

    @NotNull(message = "Units needed is required")
    @Positive(message = "Units needed must be positive")
    private Integer unitsNeeded;

    @NotNull(message = "Urgency is required")
    @Pattern(regexp = "EMERGENCY|HIGH|MEDIUM|LOW", message = "Urgency must be EMERGENCY, HIGH, MEDIUM or LOW")
    private String urgency;
}
