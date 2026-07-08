package com.somblood.service;

import com.somblood.dto.DonationRequest;
import com.somblood.dto.DonationResponse;

import java.util.List;

public interface DonationService {
    DonationResponse record(DonationRequest request);
    List<DonationResponse> getAll();
    List<DonationResponse> getHistoryForDonor(Long donorId);
}
