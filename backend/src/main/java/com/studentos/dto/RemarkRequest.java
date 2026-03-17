package com.studentos.dto;

import lombok.*;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor
public class RemarkRequest {
    private Long studentId;
    private String content;
    private String type; // POSITIVE, NEGATIVE, NEUTRAL
}
