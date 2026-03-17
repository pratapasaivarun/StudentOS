package com.studentos.dto;

import lombok.*;
import java.time.LocalDate;
import java.util.List;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor
public class AttendanceRequest {
    private Long subjectId;
    private LocalDate date;
    private List<AttendanceEntry> entries;

    @Getter @Setter @NoArgsConstructor @AllArgsConstructor
    public static class AttendanceEntry {
        private Long studentId;
        private String status; // PRESENT or ABSENT
    }
}
