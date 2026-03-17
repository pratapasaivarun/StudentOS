package com.studentos.dto;

import lombok.*;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor
public class MarkRequest {
    private Long studentId;
    private Long subjectId;
    private String examType;
    private Double maxMarks;
    private Double obtainedMarks;
}
