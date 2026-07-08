package com.somblood.mapper;

import com.somblood.dto.DonorResponse;
import com.somblood.entity.Donor;

import java.time.LocalDate;

public class DonorMapper {

    private static final int ELIGIBILITY_GAP_DAYS = 90;

    public static DonorResponse toResponse(Donor donor) {
        boolean eligible = isEligibleToDonate(donor.getLastDonationDate());

        return DonorResponse.builder()
                .id(donor.getId())
                .userId(donor.getUser().getId())
                .fullName(donor.getUser().getFullName())
                .email(donor.getUser().getEmail())
                .bloodType(donor.getBloodType().getType())
                .city(donor.getCity().getName())
                .phone(donor.getPhone())
                .gender(donor.getGender().name())
                .dateOfBirth(donor.getDateOfBirth())
                .lastDonationDate(donor.getLastDonationDate())
                .available(donor.isAvailable())
                .address(donor.getAddress())
                .eligibleToDonate(eligible)
                .build();
    }

    // Donor cannot donate again within 90 days of the last donation
    public static boolean isEligibleToDonate(LocalDate lastDonationDate) {
        if (lastDonationDate == null) {
            return true;
        }
        return LocalDate.now().isAfter(lastDonationDate.plusDays(ELIGIBILITY_GAP_DAYS));
    }
}
