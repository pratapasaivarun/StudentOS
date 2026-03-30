package com.studentos.service;

import com.studentos.dto.InsightDTO;
import com.studentos.entity.*;
import com.studentos.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.*;

@Service
@RequiredArgsConstructor
@SuppressWarnings({"unused", "null"})
public class InsightService {

    private final AttendanceRepository attendanceRepository;
    private final MarkRepository markRepository;
    private final RemarkRepository remarkRepository;
    private final SubjectRepository subjectRepository;

    public List<InsightDTO> generateInsights(Long studentId) {
        List<InsightDTO> insights = new ArrayList<>();

        // --- Attendance Insights ---
        long totalAtt = attendanceRepository.countByStudentId(studentId);
        long presentAtt = attendanceRepository.countByStudentIdAndStatus(studentId, Attendance.AttendanceStatus.PRESENT);
        double attPct = totalAtt > 0 ? (double) presentAtt / totalAtt * 100 : -1;

        if (attPct >= 0) {
            if (attPct >= 90) {
                insights.add(InsightDTO.builder()
                        .category("ATTENDANCE").severity("SUCCESS")
                        .message("Excellent attendance! You're at " + Math.round(attPct) + "% overall.")
                        .icon("🌟").actionSuggestion("Keep up the great work!")
                        .build());
            } else if (attPct >= 75) {
                insights.add(InsightDTO.builder()
                        .category("ATTENDANCE").severity("INFO")
                        .message("Good attendance at " + Math.round(attPct) + "%. Room for improvement.")
                        .icon("📊").actionSuggestion("Try to attend all upcoming classes.")
                        .build());
            } else if (attPct >= 50) {
                insights.add(InsightDTO.builder()
                        .category("ATTENDANCE").severity("WARNING")
                        .message("Attendance is getting low at " + Math.round(attPct) + "%.")
                        .icon("⚠️").actionSuggestion("Improve attendance to avoid academic penalties.")
                        .build());
            } else {
                insights.add(InsightDTO.builder()
                        .category("ATTENDANCE").severity("DANGER")
                        .message("Critical: Attendance is only " + Math.round(attPct) + "%!")
                        .icon("🚨").actionSuggestion("Immediate action needed. Meet your advisor.")
                        .build());
            }

            // Weekly attendance check
            LocalDate now = LocalDate.now();
            LocalDate weekAgo = now.minusWeeks(1);
            long weekTotal = attendanceRepository.countByStudentIdAndDateBetween(studentId, weekAgo, now);
            long weekPresent = attendanceRepository.countByStudentIdAndStatusAndDateBetween(studentId, Attendance.AttendanceStatus.PRESENT, weekAgo, now);
            if (weekTotal > 0) {
                double weekPct = (double) weekPresent / weekTotal * 100;
                if (weekPct < attPct - 10) {
                    insights.add(InsightDTO.builder()
                            .category("ATTENDANCE").severity("WARNING")
                            .message("Attendance dropped this week (" + Math.round(weekPct) + "% vs " + Math.round(attPct) + "% overall)")
                            .icon("📉").actionSuggestion("Don't miss any more classes this week.")
                            .build());
                } else if (weekPct > attPct + 10) {
                    insights.add(InsightDTO.builder()
                            .category("ATTENDANCE").severity("SUCCESS")
                            .message("Great improvement this week! Attendance is up.")
                            .icon("📈").actionSuggestion("Maintain this momentum.")
                            .build());
                }
            }
        }

        // --- Marks Insights ---
        Double avgMarks = markRepository.getAveragePercentageByStudentId(studentId);
        if (avgMarks != null) {
            if (avgMarks >= 85) {
                insights.add(InsightDTO.builder()
                        .category("MARKS").severity("SUCCESS")
                        .message("Outstanding performance! Average marks: " + Math.round(avgMarks) + "%")
                        .icon("🏆").actionSuggestion("You're on track for top honors!")
                        .build());
            } else if (avgMarks >= 60) {
                insights.add(InsightDTO.builder()
                        .category("MARKS").severity("INFO")
                        .message("Solid performance with " + Math.round(avgMarks) + "% average.")
                        .icon("💪").actionSuggestion("Focus on weaker subjects to boost your overall score.")
                        .build());
            } else if (avgMarks >= 40) {
                insights.add(InsightDTO.builder()
                        .category("MARKS").severity("WARNING")
                        .message("Marks need improvement. Average: " + Math.round(avgMarks) + "%")
                        .icon("📚").actionSuggestion("Consider extra study time and tutoring.")
                        .build());
            } else {
                insights.add(InsightDTO.builder()
                        .category("MARKS").severity("DANGER")
                        .message("Concerning marks performance at " + Math.round(avgMarks) + "%")
                        .icon("🚨").actionSuggestion("Seek academic support immediately.")
                        .build());
            }

            // Subject-wise weak spots
            List<Attendance> allAtt = attendanceRepository.findByStudentId(studentId);
            Set<Long> subjectIds = new HashSet<>();
            allAtt.forEach(a -> subjectIds.add(a.getSubject().getId()));

            for (Long subjectId : subjectIds) {
                Double subjectAvg = markRepository.getAveragePercentageByStudentIdAndSubjectId(studentId, subjectId);
                if (subjectAvg != null && subjectAvg < 40) {
                    String subjectName = subjectRepository.findById(subjectId)
                            .map(Subject::getName).orElse("Unknown");
                    insights.add(InsightDTO.builder()
                            .category("PERFORMANCE").severity("WARNING")
                            .message("Needs improvement in " + subjectName + " (" + Math.round(subjectAvg) + "%)")
                            .icon("📋").actionSuggestion("Dedicate more study time to " + subjectName)
                            .build());
                }
            }
        }

        // --- Remarks Insights ---
        List<Remark> remarks = remarkRepository.findByStudentIdOrderByCreatedAtDesc(studentId);
        long negativeCount = remarks.stream().filter(r -> "NEGATIVE".equals(r.getType())).count();
        long positiveCount = remarks.stream().filter(r -> "POSITIVE".equals(r.getType())).count();

        if (negativeCount >= 3) {
            insights.add(InsightDTO.builder()
                    .category("GENERAL").severity("WARNING")
                    .message("You have " + negativeCount + " negative remarks. Please review them.")
                    .icon("💬").actionSuggestion("Discuss with your faculty about improvement areas.")
                    .build());
        }
        if (positiveCount >= 3) {
            insights.add(InsightDTO.builder()
                    .category("GENERAL").severity("SUCCESS")
                    .message("You've received " + positiveCount + " positive remarks! Great job!")
                    .icon("⭐").actionSuggestion("Keep demonstrating excellent behavior.")
                    .build());
        }

        if (insights.isEmpty()) {
            insights.add(InsightDTO.builder()
                    .category("GENERAL").severity("INFO")
                    .message("Not enough data to generate insights yet.")
                    .icon("ℹ️").actionSuggestion("Insights will appear as more data is recorded.")
                    .build());
        }

        return insights;
    }
}
