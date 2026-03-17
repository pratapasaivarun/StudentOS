package com.studentos.dto;

import lombok.*;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class AuthResponse {
    private String token;
    private String username;
    private String fullName;
    private String email;
    private String role;
    private Long userId;
    private Long studentId; // null if not a student
}
