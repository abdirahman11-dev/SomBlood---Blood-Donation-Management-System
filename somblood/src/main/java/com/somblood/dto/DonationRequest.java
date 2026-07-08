package com.somblood.dto;

import jakarta.validation.constraints.FutureOrPresent;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class DonationRequest {

    @NotNull(message = "Donor is required")
    private Long donorId;

    @NotNull(message = "Hospital is required")
    private Long hospitalId;

    private Long bloodRequestId; // optional - can be a walk-in donation

    @NotNull(message = "Units is required")
    @Positive(message = "Units must be positive")
    private Integer units;

    @NotNull(message = "Donation date is required")
    private LocalDate donationDate;

    private String remarks;
}
