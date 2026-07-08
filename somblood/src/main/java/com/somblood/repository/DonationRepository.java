package com.somblood.repository;

import com.somblood.entity.Donation;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface DonationRepository extends JpaRepository<Donation, Long> {
    List<Donation> findByDonorIdOrderByDonationDateDesc(Long donorId);
    List<Donation> findByHospitalId(Long hospitalId);
}
