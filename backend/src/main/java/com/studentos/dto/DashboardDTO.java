package com.studentos.dto;

import lombok.*;
import java.util.List;
import java.util.Map;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class DashboardDTO {
    private long totalStudents;
    private double averageAttendance;
    private TopPerformerDTO topPerformer;
    private long atRiskStudents;
    private List<SubjectAttendanceDTO> subjectAttendance;
    private List<RecentActivityDTO> recentActivities;

    @Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
    public static class TopPerformerDTO {
        private String name;
        private String enrollmentNo;
        private double score;
    }

    @Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
    public static class SubjectAttendanceDTO {
        private String subjectName;
        private double attendancePercentage;
    }

    @Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
    public static class RecentActivityDTO {
        private String type;
        private String description;
        private String timestamp;
    }
}
