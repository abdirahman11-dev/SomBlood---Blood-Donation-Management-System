package com.somblood.service;

import com.somblood.dto.BloodRequestRequest;
import com.somblood.dto.BloodRequestResponse;

import java.util.List;

public interface BloodRequestService {
    BloodRequestResponse create(String hospitalUserEmail, BloodRequestRequest request);
    List<BloodRequestResponse> getAll();
    List<BloodRequestResponse> getOpen();
    BloodRequestResponse update(Long id, String requesterEmail, BloodRequestRequest request);
    BloodRequestResponse close(Long id, String requesterEmail);
    void delete(Long id);
}
