package com.studentos.dto;

import lombok.*;
import java.util.List;
import java.util.Map;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class HealthScoreDTO {
    private double overallScore;
    private double attendanceScore;
    private double marksScore;
    private double consistencyScore;
    private String status; // EXCELLENT, GOOD, AVERAGE, AT_RISK
    private String color;  // green, yellow, orange, red
    private Map<String, Double> subjectWiseScores;
}
