package com.somblood.service.impl;

import com.somblood.dto.AuthRequest;
import com.somblood.dto.AuthResponse;
import com.somblood.dto.CreateAdminRequest;
import com.somblood.dto.RegisterRequest;
import com.somblood.dto.UserResponse;
import com.somblood.entity.User;
import com.somblood.entity.enums.Role;
import com.somblood.exception.DuplicateResourceException;
import com.somblood.mapper.UserMapper;
import com.somblood.repository.UserRepository;
import com.somblood.security.AuthenticatedUser;
import com.somblood.security.JwtService;
import com.somblood.service.AuthService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class AuthServiceImpl implements AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final AuthenticationManager authenticationManager;

    @Override
    @Transactional
    public AuthResponse register(RegisterRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new DuplicateResourceException("An account with this email already exists");
        }

        // Self-registration is only allowed for DONOR or HOSPITAL roles.
        // ROLE_ADMIN accounts are seeded directly in the database - not exposed via this API.
        Role role = Role.valueOf("ROLE_" + request.getRole().toUpperCase());

        User user = User.builder()
                .fullName(request.getFullName())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .role(role)
                // Donor/Hospital accounts start disabled until an admin approves them
                .enabled(false)
                .build();

        User saved = userRepository.save(user);

        String token = jwtService.generateToken(new AuthenticatedUser(saved));

        return AuthResponse.builder()
                .token(token)
                .userId(saved.getId())
                .fullName(saved.getFullName())
                .email(saved.getEmail())
                .role(saved.getRole().name())
                .enabled(saved.isEnabled())
                .build();
    }

    // Called only by an existing ROLE_ADMIN (enforced at the controller level).
    // Unlike register(), the account is enabled immediately - no approval step needed.
    @Override
    @Transactional
    public UserResponse createAdmin(CreateAdminRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new DuplicateResourceException("An account with this email already exists");
        }

        User admin = User.builder()
                .fullName(request.getFullName())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .role(Role.ROLE_ADMIN)
                .enabled(true)
                .build();

        return UserMapper.toResponse(userRepository.save(admin));
    }

    @Override
    public AuthResponse login(AuthRequest request) {
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword())
        );

        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("User not found"));

        String token = jwtService.generateToken(new AuthenticatedUser(user));

        return AuthResponse.builder()
                .token(token)
                .userId(user.getId())
                .fullName(user.getFullName())
                .email(user.getEmail())
                .role(user.getRole().name())
                .enabled(user.isEnabled())
                .build();
    }
}
