package com.somblood.service;

import com.somblood.dto.UserResponse;

import java.util.List;

public interface UserService {
    List<UserResponse> getAll();
    UserResponse getById(Long id);
    UserResponse updateEnabled(Long id, boolean enabled);
    void delete(Long id);
}
