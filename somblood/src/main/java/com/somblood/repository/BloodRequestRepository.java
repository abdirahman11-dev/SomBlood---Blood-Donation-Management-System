package com.somblood.repository;

import com.somblood.entity.BloodRequest;
import com.somblood.entity.enums.RequestStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface BloodRequestRepository extends JpaRepository<BloodRequest, Long> {
    List<BloodRequest> findByStatus(RequestStatus status);
    List<BloodRequest> findByHospitalId(Long hospitalId);
}
