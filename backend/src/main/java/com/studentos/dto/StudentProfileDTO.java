package com.studentos.dto;

import lombok.*;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class StudentProfileDTO {
    private Long id;
    private Long userId;
    private String fullName;
    private String email;
    private String username;
    private String enrollmentNo;
    private String department;
    private Integer semester;
    private String section;
    private String phone;
    private String guardianName;
    private String guardianPhone;
    private double attendancePercentage;
    private double averageMarks;
    private double healthScore;
}
