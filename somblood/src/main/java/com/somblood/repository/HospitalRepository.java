package com.somblood.repository;

import com.somblood.entity.Hospital;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface HospitalRepository extends JpaRepository<Hospital, Long> {
    Optional<Hospital> findByUserId(Long userId);
    Optional<Hospital> findByEmail(String email);
    boolean existsByEmail(String email);
}
