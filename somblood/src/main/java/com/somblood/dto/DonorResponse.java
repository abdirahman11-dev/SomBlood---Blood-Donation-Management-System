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
public class DonorResponse {
    private Long id;
    private Long userId;
    private String fullName;
    private String email;
    private String bloodType;
    private String city;
    private String phone;
    private String gender;
    private LocalDate dateOfBirth;
    private LocalDate lastDonationDate;
    private boolean available;
    private String address;
    private boolean eligibleToDonate; // computed: 90-day rule
}
