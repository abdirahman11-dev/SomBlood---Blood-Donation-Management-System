package com.somblood.repository;

import com.somblood.entity.Donor;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface DonorRepository extends JpaRepository<Donor, Long> {
    Optional<Donor> findByUserId(Long userId);
    List<Donor> findByCity_NameIgnoreCase(String cityName);
    List<Donor> findByBloodType_TypeIgnoreCase(String bloodType);
    List<Donor> findByAvailableTrue();
}
