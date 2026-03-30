package com.studentos.service;

import com.studentos.dto.AttendanceRequest;
import com.studentos.entity.*;
import com.studentos.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.*;
import java.util.stream.Collectors;
import java.util.Objects;

@Service
@RequiredArgsConstructor
@SuppressWarnings({"unused", "null"})
public class AttendanceService {

    private final AttendanceRepository attendanceRepository;
    private final StudentRepository studentRepository;
    private final SubjectRepository subjectRepository;
    private final UserRepository userRepository;
    private final ActivityLogRepository activityLogRepository;

    @Transactional
    public List<Attendance> markAttendance(AttendanceRequest request, Long facultyUserId) {
        Objects.requireNonNull(facultyUserId, "facultyUserId must not be null");
        Long requestedSubjectId = Objects.requireNonNull(request.getSubjectId(), "subjectId must not be null");
        Subject subject = subjectRepository.findById(requestedSubjectId)
                .orElseThrow(() -> new RuntimeException("Subject not found"));
        User faculty = userRepository.findById(facultyUserId)
                .orElseThrow(() -> new RuntimeException("Faculty not found"));

        List<Attendance> records = new ArrayList<>();
        for (AttendanceRequest.AttendanceEntry entry : request.getEntries()) {
            Long studentId = Objects.requireNonNull(entry.getStudentId(), "studentId in entry must not be null");
            Student student = studentRepository.findById(studentId)
                    .orElseThrow(() -> new RuntimeException("Student not found: " + studentId));

            Optional<Attendance> existing = attendanceRepository.findByStudentIdAndSubjectIdAndDate(
                    studentId, requestedSubjectId, request.getDate());
            
            Attendance attendance;
            if (existing.isPresent()) {
                attendance = existing.get();
                attendance.setStatus(Attendance.AttendanceStatus.valueOf(entry.getStatus().toUpperCase()));
                attendance.setMarkedBy(faculty);
            } else {
                attendance = Attendance.builder()
                        .student(student)
                        .subject(subject)
                        .date(request.getDate())
                        .status(Attendance.AttendanceStatus.valueOf(entry.getStatus().toUpperCase()))
                        .markedBy(faculty)
                        .build();
            }
            Attendance savedAttendance = attendanceRepository.save(attendance);
            if (savedAttendance != null) {
                records.add(savedAttendance);
            }

            // Log activity
            ActivityLog log = ActivityLog.builder()
                    .student(student)
                    .type("ATTENDANCE")
                    .description("Attendance marked as " + entry.getStatus() + " for " + subject.getName())
                    .build();
            activityLogRepository.save(log);
        }
        return records;
    }

    public List<Attendance> getByStudent(Long studentId) {
        return attendanceRepository.findByStudentId(studentId);
    }

    public List<Attendance> getByStudentAndSubject(Long studentId, Long subjectId) {
        return attendanceRepository.findByStudentIdAndSubjectId(studentId, subjectId);
    }

    public Map<String, Object> getAttendanceStats(Long studentId) {
        long present = attendanceRepository.countByStudentIdAndStatus(studentId, Attendance.AttendanceStatus.PRESENT);
        long total = attendanceRepository.countByStudentId(studentId);
        double percentage = total > 0 ? (double) present / total * 100 : 0;

        Map<String, Object> stats = new HashMap<>();
        stats.put("present", present);
        stats.put("absent", total - present);
        stats.put("total", total);
        stats.put("percentage", Math.round(percentage * 100.0) / 100.0);
        return stats;
    }

    public List<Map<String, Object>> getSubjectWiseAttendance(Long studentId) {
        List<Attendance> allRecords = attendanceRepository.findByStudentId(studentId);
        Map<Long, List<Attendance>> bySubject = allRecords.stream()
                .collect(Collectors.groupingBy(a -> a.getSubject().getId()));

        List<Map<String, Object>> result = new ArrayList<>();
        bySubject.forEach((subjectId, records) -> {
            long present = records.stream().filter(a -> a.getStatus() == Attendance.AttendanceStatus.PRESENT).count();
            long total = records.size();
            Map<String, Object> entry = new HashMap<>();
            entry.put("subjectId", subjectId);
            entry.put("subjectName", records.get(0).getSubject().getName());
            entry.put("subjectCode", records.get(0).getSubject().getCode());
            entry.put("present", present);
            entry.put("absent", total - present);
            entry.put("total", total);
            entry.put("percentage", total > 0 ? Math.round((double) present / total * 10000.0) / 100.0 : 0);
            result.add(entry);
        });
        return result;
    }
}
