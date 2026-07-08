package com.somblood.mapper;

import com.somblood.dto.DonationResponse;
import com.somblood.entity.Donation;

public class DonationMapper {

    public static DonationResponse toResponse(Donation donation) {
        return DonationResponse.builder()
                .id(donation.getId())
                .donorId(donation.getDonor().getId())
                .donorName(donation.getDonor().getUser().getFullName())
                .hospitalId(donation.getHospital().getId())
                .hospitalName(donation.getHospital().getName())
                .bloodRequestId(donation.getBloodRequest() != null ? donation.getBloodRequest().getId() : null)
                .units(donation.getUnits())
                .donationDate(donation.getDonationDate())
                .remarks(donation.getRemarks())
                .build();
    }
}
