package com.somblood.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class DonationResponse {
    private Long id;
    private Long donorId;
    private String donorName;
    private Long hospitalId;
    private String hospitalName;
    private Long bloodRequestId;
    private Integer units;
    private LocalDate donationDate;
    private String remarks;
}
