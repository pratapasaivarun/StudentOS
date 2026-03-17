package com.studentos.dto;

import jakarta.validation.constraints.*;
import lombok.*;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor
public class RegisterRequest {
    @NotBlank
    private String username;
    @NotBlank
    @Email
    private String email;
    @NotBlank
    @Size(min = 6)
    private String password;
    @NotBlank
    private String fullName;
    @NotBlank
    private String role; // ADMIN, FACULTY, STUDENT
    private String department;
    // Student-specific
    private String enrollmentNo;
    private Integer semester;
    private String section;
}
