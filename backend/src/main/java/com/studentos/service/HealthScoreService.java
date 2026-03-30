package com.studentos.service;

import com.studentos.dto.HealthScoreDTO;
import com.studentos.entity.*;
import com.studentos.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class HealthScoreService {

    private final AttendanceRepository attendanceRepository;
    private final MarkRepository markRepository;

    /**
     * Calculate health score (0-100) based on:
     * - Attendance (35%)
     * - Marks (40%)
     * - Consistency (25%)
     */
    public HealthScoreDTO calculateHealthScore(Long studentId) {
        // 1. Attendance Score
        long present = attendanceRepository.countByStudentIdAndStatus(studentId, Attendance.AttendanceStatus.PRESENT);
        long total = attendanceRepository.countByStudentId(studentId);
        double attendancePct = total > 0 ? (double) present / total * 100 : 50; // default 50 if no data
        double attendanceScore = Math.min(attendancePct, 100);

        // 2. Marks Score
        Double avgMarks = markRepository.getAveragePercentageByStudentId(studentId);
        double marksScore = avgMarks != null ? Math.min(avgMarks, 100) : 50; // default 50 if no data

        // 3. Consistency Score - based on recent vs overall performance
        double consistencyScore = calculateConsistency(studentId);

        // Overall
        double overall = (attendanceScore * 0.35) + (marksScore * 0.40) + (consistencyScore * 0.25);
        overall = Math.round(overall * 100.0) / 100.0;

        // Status and color
        String status, color;
        if (overall >= 75) { status = "EXCELLENT"; color = "#10b981"; }
        else if (overall >= 60) { status = "GOOD"; color = "#3b82f6"; }
        else if (overall >= 45) { status = "AVERAGE"; color = "#f59e0b"; }
        else { status = "AT_RISK"; color = "#ef4444"; }

        // Subject-wise scores
        Map<String, Double> subjectScores = new HashMap<>();
        List<Attendance> allAttendance = attendanceRepository.findByStudentId(studentId);
        
        // Use a set to collect unique subject IDs with null safety
        Set<Long> subjectIds = allAttendance.stream()
                .filter(a -> a.getSubject() != null)
                .map(a -> a.getSubject().getId())
                .collect(Collectors.toSet());

        for (Long subjectId : subjectIds) {
            long sPres = attendanceRepository.countByStudentIdAndSubjectIdAndStatus(studentId, subjectId, Attendance.AttendanceStatus.PRESENT);
            long sTotal = attendanceRepository.countByStudentIdAndSubjectId(studentId, subjectId);
            double sAttPct = sTotal > 0 ? (double) sPres / sTotal * 100 : 50;

            Double sMarkPct = markRepository.getAveragePercentageByStudentIdAndSubjectId(studentId, subjectId);
            double sMarks = sMarkPct != null ? sMarkPct : 50;

            double subjectScore = (sAttPct * 0.4 + sMarks * 0.6);
            String subjectName = allAttendance.stream()
                    .filter(a -> a.getSubject() != null && a.getSubject().getId().equals(subjectId))
                    .findFirst()
                    .map(a -> a.getSubject().getName())
                    .orElse("Unknown Subject");
            subjectScores.put(subjectName, Math.round(subjectScore * 100.0) / 100.0);
        }

        return HealthScoreDTO.builder()
                .overallScore(overall)
                .attendanceScore(Math.round(attendanceScore * 100.0) / 100.0)
                .marksScore(Math.round(marksScore * 100.0) / 100.0)
                .consistencyScore(Math.round(consistencyScore * 100.0) / 100.0)
                .status(status)
                .color(color)
                .subjectWiseScores(subjectScores)
                .build();
    }

    private double calculateConsistency(Long studentId) {
        // Compare recent 2-week performance with overall
        LocalDate now = LocalDate.now();
        LocalDate twoWeeksAgo = now.minusWeeks(2);

        long recentPresent = attendanceRepository.countByStudentIdAndStatusAndDateBetween(studentId, Attendance.AttendanceStatus.PRESENT, twoWeeksAgo, now);
        long recentTotal = attendanceRepository.countByStudentIdAndDateBetween(studentId, twoWeeksAgo, now);
        double recentPct = recentTotal > 0 ? (double) recentPresent / recentTotal * 100 : 50;

        long overallPresent = attendanceRepository.countByStudentIdAndStatus(studentId, Attendance.AttendanceStatus.PRESENT);
        long overallTotal = attendanceRepository.countByStudentId(studentId);
        double overallPct = overallTotal > 0 ? (double) overallPresent / overallTotal * 100 : 50;

        // If recent is better or equal to overall, consistency is high
        double diff = recentPct - overallPct;
        double consistency;
        if (diff >= 0) {
            consistency = Math.min(80 + diff * 0.5, 100); // Improving = high score
        } else {
            consistency = Math.max(60 + diff, 20); // Declining = lower score
        }

        return consistency;
    }
}
