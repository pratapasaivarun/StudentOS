package com.studentos.service;

import com.studentos.dto.DashboardDTO;
import com.studentos.dto.HealthScoreDTO;
import com.studentos.entity.*;
import com.studentos.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class DashboardService {

    private final StudentRepository studentRepository;
    private final AttendanceRepository attendanceRepository;
    private final MarkRepository markRepository;
    private final ActivityLogRepository activityLogRepository;
    private final SubjectRepository subjectRepository;
    private final HealthScoreService healthScoreService;

    public DashboardDTO getDashboardData() {
        List<Student> allStudents = studentRepository.findAll();
        long totalStudents = allStudents.size();

        // Average attendance across all students
        double totalAttPct = 0;
        int studentsWithAtt = 0;
        DashboardDTO.TopPerformerDTO topPerformer = null;
        double topScore = -1;
        long atRiskCount = 0;

        for (Student student : allStudents) {
            long present = attendanceRepository.countPresentByStudentId(student.getId());
            long total = attendanceRepository.countTotalByStudentId(student.getId());
            if (total > 0) {
                double pct = (double) present / total * 100;
                totalAttPct += pct;
                studentsWithAtt++;
            }

            try {
                HealthScoreDTO hs = healthScoreService.calculateHealthScore(student.getId());
                if (hs.getOverallScore() > topScore) {
                    topScore = hs.getOverallScore();
                    topPerformer = DashboardDTO.TopPerformerDTO.builder()
                            .name(student.getUser().getFullName())
                            .enrollmentNo(student.getEnrollmentNo())
                            .score(hs.getOverallScore())
                            .build();
                }
                if (hs.getOverallScore() < 45) {
                    atRiskCount++;
                }
            } catch (Exception ignored) {}
        }

        double avgAttendance = studentsWithAtt > 0 ? Math.round(totalAttPct / studentsWithAtt * 100.0) / 100.0 : 0;

        // Subject attendance overview
        List<DashboardDTO.SubjectAttendanceDTO> subjectAttendance = new ArrayList<>();
        List<Subject> subjects = subjectRepository.findAll();
        for (Subject subject : subjects) {
            long subPresent = 0, subTotal = 0;
            for (Student student : allStudents) {
                subPresent += attendanceRepository.countPresentByStudentIdAndSubjectId(student.getId(), subject.getId());
                subTotal += attendanceRepository.countTotalByStudentIdAndSubjectId(student.getId(), subject.getId());
            }
            if (subTotal > 0) {
                subjectAttendance.add(DashboardDTO.SubjectAttendanceDTO.builder()
                        .subjectName(subject.getName())
                        .attendancePercentage(Math.round((double) subPresent / subTotal * 10000.0) / 100.0)
                        .build());
            }
        }

        return DashboardDTO.builder()
                .totalStudents(totalStudents)
                .averageAttendance(avgAttendance)
                .topPerformer(topPerformer)
                .atRiskStudents(atRiskCount)
                .subjectAttendance(subjectAttendance)
                .build();
    }
}
