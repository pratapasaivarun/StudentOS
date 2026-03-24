package com.studentos.service;

import com.studentos.dto.*;
import com.studentos.entity.*;
import com.studentos.repository.*;
import com.studentos.security.JwtTokenProvider;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@SuppressWarnings({"unused", "null"})
public class AuthService {

    private final UserRepository userRepository;
    private final StudentRepository studentRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtTokenProvider jwtTokenProvider;
    private final AuthenticationManager authenticationManager;

    public AuthResponse login(LoginRequest request) {
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.getUsername(), request.getPassword()));

        User user = userRepository.findByUsername(request.getUsername())
                .orElseThrow(() -> new RuntimeException("User not found"));

        String token = jwtTokenProvider.generateToken(user);

        Long studentId = null;
        if (user.getRole() == Role.STUDENT) {
            studentId = studentRepository.findByUserId(user.getId())
                    .map(Student::getId).orElse(null);
        }

        return AuthResponse.builder()
                .token(token)
                .username(user.getUsername())
                .fullName(user.getFullName())
                .email(user.getEmail())
                .role(user.getRole().name())
                .userId(user.getId())
                .studentId(studentId)
                .build();
    }

    @Transactional
    public AuthResponse register(RegisterRequest request) {
        if (userRepository.existsByUsername(request.getUsername())) {
            throw new RuntimeException("Username already exists");
        }
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email already exists");
        }

        User user = User.builder()
                .username(request.getUsername())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .fullName(request.getFullName())
                .role(Role.valueOf(request.getRole().toUpperCase()))
                .department(request.getDepartment())
                .build();

        user = userRepository.save(user);

        Long studentId = null;
        if (user.getRole() == Role.STUDENT) {
            Student student = Student.builder()
                    .user(user)
                    .enrollmentNo(request.getEnrollmentNo() != null ? request.getEnrollmentNo() : "ENR-" + user.getId())
                    .department(request.getDepartment())
                    .semester(request.getSemester() != null ? request.getSemester() : 1)
                    .section(request.getSection() != null ? request.getSection() : "A")
                    .build();
            student = studentRepository.save(student);
            studentId = student.getId();
        }

        String token = jwtTokenProvider.generateToken(user);

        return AuthResponse.builder()
                .token(token)
                .username(user.getUsername())
                .fullName(user.getFullName())
                .email(user.getEmail())
                .role(user.getRole().name())
                .userId(user.getId())
                .studentId(studentId)
                .build();
    }
}
