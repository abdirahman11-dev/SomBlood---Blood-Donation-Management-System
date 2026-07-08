package com.somblood.dto;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PositiveOrZero;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class BloodInventoryDto {
    private Long id;

    @NotNull(message = "Hospital is required")
    private Long hospitalId;

    @NotNull(message = "Blood type is required")
    private Long bloodTypeId;
    private String bloodType; // read-only, for responses

    @NotNull(message = "Available units is required")
    @PositiveOrZero(message = "Available units cannot be negative")
    private Integer availableUnits;

    private LocalDateTime lastUpdated;
}
