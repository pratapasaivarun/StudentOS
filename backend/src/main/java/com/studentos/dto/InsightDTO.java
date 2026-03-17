package com.studentos.dto;

import lombok.*;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class InsightDTO {
    private String category; // ATTENDANCE, MARKS, PERFORMANCE, GENERAL
    private String severity; // INFO, WARNING, SUCCESS, DANGER
    private String message;
    private String icon; // emoji or icon name
    private String actionSuggestion;
}
