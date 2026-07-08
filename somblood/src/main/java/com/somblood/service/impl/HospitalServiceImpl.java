package com.somblood.service.impl;

import com.somblood.dto.HospitalRequest;
import com.somblood.dto.HospitalResponse;
import com.somblood.entity.City;
import com.somblood.entity.Hospital;
import com.somblood.entity.User;
import com.somblood.exception.DuplicateResourceException;
import com.somblood.exception.ResourceNotFoundException;
import com.somblood.exception.UnauthorizedException;
import com.somblood.mapper.HospitalMapper;
import com.somblood.repository.CityRepository;
import com.somblood.repository.HospitalRepository;
import com.somblood.repository.UserRepository;
import com.somblood.service.HospitalService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service

@RequiredArgsConstructor
public class HospitalServiceImpl implements HospitalService {

    private final HospitalRepository hospitalRepository;
    private final UserRepository userRepository;
    private final CityRepository cityRepository;

    @Override
    public HospitalResponse createProfile(String userEmail, HospitalRequest request) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        hospitalRepository.findByUserId(user.getId()).ifPresent(h -> {
            throw new DuplicateResourceException("Hospital profile already exists for this user");
        });

        if (hospitalRepository.existsByEmail(request.getEmail())) {
            throw new DuplicateResourceException("Hospital with this email already exists");
        }

        City city = cityRepository.findById(request.getCityId())
                .orElseThrow(() -> new ResourceNotFoundException("City not found with id: " + request.getCityId()));

        Hospital hospital = Hospital.builder()
                .user(user)
                .name(request.getName())
                .email(request.getEmail())
                .phone(request.getPhone())
                .address(request.getAddress())
                .city(city)
                .build();

        return HospitalMapper.toResponse(hospitalRepository.save(hospital));
    }

    @Override
    public List<HospitalResponse> getAll() {
        return hospitalRepository.findAll().stream().map(HospitalMapper::toResponse).toList();
    }

    @Override
    public HospitalResponse getById(Long id) {
        return HospitalMapper.toResponse(findEntity(id));
    }

    @Override
    public HospitalResponse update(Long id, String requesterEmail, HospitalRequest request) {
        Hospital hospital = findEntity(id);
        assertOwnerOrAdmin(hospital, requesterEmail);

        City city = cityRepository.findById(request.getCityId())
                .orElseThrow(() -> new ResourceNotFoundException("City not found with id: " + request.getCityId()));

        hospital.setName(request.getName());
        hospital.setEmail(request.getEmail());
        hospital.setPhone(request.getPhone());
        hospital.setAddress(request.getAddress());
        hospital.setCity(city);

        return HospitalMapper.toResponse(hospitalRepository.save(hospital));
    }

    @Override
    public void delete(Long id) {
        hospitalRepository.delete(findEntity(id));
    }

    private void assertOwnerOrAdmin(Hospital hospital, String requesterEmail) {
        boolean isOwner = hospital.getUser().getEmail().equalsIgnoreCase(requesterEmail);
        boolean isAdmin = userRepository.findByEmail(requesterEmail)
                .map(u -> u.getRole().name().equals("ROLE_ADMIN"))
                .orElse(false);
        if (!isOwner && !isAdmin) {
            throw new UnauthorizedException("You can only manage your own hospital profile");
        }
    }

    private Hospital findEntity(Long id) {
        return hospitalRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Hospital not found with id: " + id));
    }
}
