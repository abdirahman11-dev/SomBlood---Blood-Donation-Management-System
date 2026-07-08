package com.somblood.service;

import com.somblood.dto.DonorRequest;
import com.somblood.dto.DonorResponse;

import java.util.List;

public interface DonorService {
    DonorResponse createProfile(String userEmail, DonorRequest request);
    List<DonorResponse> getAll();
    DonorResponse getById(Long id);
    DonorResponse update(Long id, String requesterEmail, DonorRequest request);
    void delete(Long id);
    List<DonorResponse> getByCity(String city);
    List<DonorResponse> getByBloodType(String bloodType);
    List<DonorResponse> getAvailable();
    DonorResponse updateAvailability(Long id, String requesterEmail, boolean available);
}
