package com.somblood.repository;

import com.somblood.entity.BloodInventory;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface BloodInventoryRepository extends JpaRepository<BloodInventory, Long> {
    List<BloodInventory> findByHospitalId(Long hospitalId);
    Optional<BloodInventory> findByHospitalIdAndBloodTypeId(Long hospitalId, Long bloodTypeId);
}
