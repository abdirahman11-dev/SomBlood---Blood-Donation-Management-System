package com.somblood.service.impl;

import com.somblood.dto.UserResponse;
import com.somblood.entity.User;
import com.somblood.exception.ResourceNotFoundException;
import com.somblood.mapper.UserMapper;
import com.somblood.repository.UserRepository;
import com.somblood.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service

@RequiredArgsConstructor
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;

    @Override
    public List<UserResponse> getAll() {
        return userRepository.findAll().stream().map(UserMapper::toResponse).toList();
    }

    @Override
    public UserResponse getById(Long id) {
        return UserMapper.toResponse(findEntity(id));
    }

    // Used by Admin to approve donor/hospital self-registrations (enabled = true)
    // or to disable an account (enabled = false)
    @Override
    public UserResponse updateEnabled(Long id, boolean enabled) {
        User user = findEntity(id);
        user.setEnabled(enabled);
        return UserMapper.toResponse(userRepository.save(user));
    }

    @Override
    public void delete(Long id) {
        userRepository.delete(findEntity(id));
    }

    private User findEntity(Long id) {
        return userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + id));
    }
}
