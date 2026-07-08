package com.somblood.service;

import com.somblood.dto.HospitalRequest;
import com.somblood.dto.HospitalResponse;

import java.util.List;

public interface HospitalService {
    HospitalResponse createProfile(String userEmail, HospitalRequest request);
    List<HospitalResponse> getAll();
    HospitalResponse getById(Long id);
    HospitalResponse update(Long id, String requesterEmail, HospitalRequest request);
    void delete(Long id);
}
