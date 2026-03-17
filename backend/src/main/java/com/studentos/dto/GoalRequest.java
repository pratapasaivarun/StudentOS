package com.studentos.dto;

import lombok.*;
import java.time.LocalDate;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor
public class GoalRequest {
    private String title;
    private String description;
    private Double targetValue;
    private Double currentValue;
    private String unit;
    private LocalDate deadline;
}
