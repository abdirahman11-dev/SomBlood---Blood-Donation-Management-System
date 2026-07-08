package com.somblood.repository;

import com.somblood.entity.BloodType;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface BloodTypeRepository extends JpaRepository<BloodType, Long> {
    Optional<BloodType> findByTypeIgnoreCase(String type);
}
