package com.somblood.service.impl;

import com.somblood.dto.DonorRequest;
import com.somblood.dto.DonorResponse;
import com.somblood.entity.BloodType;
import com.somblood.entity.City;
import com.somblood.entity.Donor;
import com.somblood.entity.User;
import com.somblood.entity.enums.Gender;
import com.somblood.exception.DuplicateResourceException;
import com.somblood.exception.ResourceNotFoundException;
import com.somblood.exception.UnauthorizedException;
import com.somblood.mapper.DonorMapper;
import com.somblood.repository.BloodTypeRepository;
import com.somblood.repository.CityRepository;
import com.somblood.repository.DonorRepository;
import com.somblood.repository.UserRepository;
import com.somblood.service.DonorService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service

@RequiredArgsConstructor
public class DonorServiceImpl implements DonorService {

    private final DonorRepository donorRepository;
    private final UserRepository userRepository;
    private final BloodTypeRepository bloodTypeRepository;
    private final CityRepository cityRepository;

    @Override
    public DonorResponse createProfile(String userEmail, DonorRequest request) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        donorRepository.findByUserId(user.getId()).ifPresent(d -> {
            throw new DuplicateResourceException("Donor profile already exists for this user");
        });

        BloodType bloodType = findBloodType(request.getBloodTypeId());
        City city = findCity(request.getCityId());

        Donor donor = Donor.builder()
                .user(user)
                .bloodType(bloodType)
                .city(city)
                .phone(request.getPhone())
                .gender(Gender.valueOf(request.getGender().toUpperCase()))
                .dateOfBirth(request.getDateOfBirth())
                .available(true)
                .address(request.getAddress())
                .build();

        return DonorMapper.toResponse(donorRepository.save(donor));
    }

    @Override
    public List<DonorResponse> getAll() {
        return donorRepository.findAll().stream().map(DonorMapper::toResponse).toList();
    }

    @Override
    public DonorResponse getById(Long id) {
        return DonorMapper.toResponse(findEntity(id));
    }

    @Override
    public DonorResponse update(Long id, String requesterEmail, DonorRequest request) {
        Donor donor = findEntity(id);
        assertOwnerOrAdmin(donor, requesterEmail);

        donor.setBloodType(findBloodType(request.getBloodTypeId()));
        donor.setCity(findCity(request.getCityId()));
        donor.setPhone(request.getPhone());
        donor.setGender(Gender.valueOf(request.getGender().toUpperCase()));
        donor.setDateOfBirth(request.getDateOfBirth());
        donor.setAddress(request.getAddress());

        return DonorMapper.toResponse(donorRepository.save(donor));
    }

    @Override
    public void delete(Long id) {
        donorRepository.delete(findEntity(id));
    }

    @Override
    public List<DonorResponse> getByCity(String city) {
        return donorRepository.findByCity_NameIgnoreCase(city).stream().map(DonorMapper::toResponse).toList();
    }

    @Override
    public List<DonorResponse> getByBloodType(String bloodType) {
        return donorRepository.findByBloodType_TypeIgnoreCase(bloodType).stream().map(DonorMapper::toResponse).toList();
    }

    @Override
    public List<DonorResponse> getAvailable() {
        return donorRepository.findByAvailableTrue().stream().map(DonorMapper::toResponse).toList();
    }

    @Override
    public DonorResponse updateAvailability(Long id, String requesterEmail, boolean available) {
        Donor donor = findEntity(id);
        assertOwnerOrAdmin(donor, requesterEmail);
        donor.setAvailable(available);
        return DonorMapper.toResponse(donorRepository.save(donor));
    }

    private void assertOwnerOrAdmin(Donor donor, String requesterEmail) {
        boolean isOwner = donor.getUser().getEmail().equalsIgnoreCase(requesterEmail);
        boolean isAdmin = userRepository.findByEmail(requesterEmail)
                .map(u -> u.getRole().name().equals("ROLE_ADMIN"))
                .orElse(false);
        if (!isOwner && !isAdmin) {
            throw new UnauthorizedException("You can only manage your own donor profile");
        }
    }

    private Donor findEntity(Long id) {
        return donorRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Donor not found with id: " + id));
    }

    private BloodType findBloodType(Long id) {
        return bloodTypeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Blood type not found with id: " + id));
    }

    private City findCity(Long id) {
        return cityRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("City not found with id: " + id));
    }
}
