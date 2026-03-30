package com.studentos.service;

import com.studentos.dto.*;
import com.studentos.entity.*;
import com.studentos.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@SuppressWarnings({"unused", "null"})
public class StudentService {

    private final StudentRepository studentRepository;
    private final AttendanceRepository attendanceRepository;
    private final MarkRepository markRepository;
    private final HealthScoreService healthScoreService;

    public List<StudentProfileDTO> getAllStudents() {
        return studentRepository.findAll().stream()
                .map(this::toProfileDTO)
                .collect(Collectors.toList());
    }

    public StudentProfileDTO getStudentProfile(Long studentId) {
        Student student = studentRepository.findById(studentId)
                .orElseThrow(() -> new RuntimeException("Student not found"));
        return toProfileDTO(student);
    }

    public StudentProfileDTO getStudentByUserId(Long userId) {
        Student student = studentRepository.findByUserId(userId)
                .orElseThrow(() -> new RuntimeException("Student not found for user"));
        return toProfileDTO(student);
    }

    public List<StudentProfileDTO> searchStudents(String search) {
        return studentRepository.searchStudents(search).stream()
                .map(this::toProfileDTO)
                .collect(Collectors.toList());
    }

    public List<StudentProfileDTO> getStudentsByDepartment(String department) {
        return studentRepository.findByDepartment(department).stream()
                .map(this::toProfileDTO)
                .collect(Collectors.toList());
    }

    public Map<String, Object> generateInsights(Long studentId) {
        long total = attendanceRepository.countByStudentId(studentId);
        long present = attendanceRepository.countByStudentIdAndStatus(studentId, Attendance.AttendanceStatus.PRESENT);
        double attendancePct = total > 0 ? (double) present / total * 100 : 0;

        Double avgMarks = markRepository.getAveragePercentageByStudentId(studentId);
        if (avgMarks == null) avgMarks = 0.0;
        
        return null;
    }

    private StudentProfileDTO toProfileDTO(Student student) {
        long present = attendanceRepository.countByStudentIdAndStatus(student.getId(), Attendance.AttendanceStatus.PRESENT);
        long total = attendanceRepository.countByStudentId(student.getId());
        double attendancePct = total > 0 ? (double) present / total * 100 : 0;

        Double avgMarks = markRepository.getAveragePercentageByStudentId(student.getId());
        if (avgMarks == null) avgMarks = 0.0;

        HealthScoreDTO healthScore = healthScoreService.calculateHealthScore(student.getId());

        return StudentProfileDTO.builder()
                .id(student.getId())
                .userId(student.getUser().getId())
                .fullName(student.getUser().getFullName())
                .email(student.getUser().getEmail())
                .username(student.getUser().getUsername())
                .enrollmentNo(student.getEnrollmentNo())
                .department(student.getDepartment())
                .semester(student.getSemester())
                .section(student.getSection())
                .phone(student.getPhone())
                .guardianName(student.getGuardianName())
                .guardianPhone(student.getGuardianPhone())
                .attendancePercentage(Math.round(attendancePct * 100.0) / 100.0)
                .averageMarks(Math.round(avgMarks * 100.0) / 100.0)
                .healthScore(healthScore.getOverallScore())
                .build();
    }
}
