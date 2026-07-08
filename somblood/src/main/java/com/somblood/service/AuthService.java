package com.somblood.service;

import com.somblood.dto.AuthRequest;
import com.somblood.dto.AuthResponse;
import com.somblood.dto.CreateAdminRequest;
import com.somblood.dto.RegisterRequest;
import com.somblood.dto.UserResponse;

public interface AuthService {
    AuthResponse register(RegisterRequest request);
    AuthResponse login(AuthRequest request);
    UserResponse createAdmin(CreateAdminRequest request);
}
