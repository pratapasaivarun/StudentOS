package com.studentos.service;

import com.studentos.dto.RemarkRequest;
import com.studentos.entity.*;
import com.studentos.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Objects;

@Service
@RequiredArgsConstructor
@SuppressWarnings({"unused", "null"})
public class RemarkService {

    private final RemarkRepository remarkRepository;
    private final StudentRepository studentRepository;
    private final UserRepository userRepository;
    private final ActivityLogRepository activityLogRepository;

    @Transactional
    public Remark addRemark(RemarkRequest request, Long facultyUserId) {
        Objects.requireNonNull(request.getStudentId(), "studentId must not be null");
        Objects.requireNonNull(facultyUserId, "facultyUserId must not be null");

        Long requestedStudentId = Objects.requireNonNull(request.getStudentId(), "studentId must not be null");
        Student student = studentRepository.findById(requestedStudentId)
                .orElseThrow(() -> new RuntimeException("Student not found"));
        User faculty = userRepository.findById(facultyUserId)
                .orElseThrow(() -> new RuntimeException("Faculty not found"));

        Remark remark = Remark.builder()
                .student(student)
                .content(request.getContent())
                .type(request.getType() != null ? request.getType() : "NEUTRAL")
                .createdBy(faculty)
                .build();

        remark = remarkRepository.save(remark);

        activityLogRepository.save(Objects.requireNonNull(ActivityLog.builder()
                .student(student)
                .type("REMARK")
                .description("New " + remark.getType().toLowerCase() + " remark: " + request.getContent())
                .build()));

        return remark;
    }

    public List<Remark> getByStudent(Long studentId) {
        return remarkRepository.findByStudentIdOrderByCreatedAtDesc(studentId);
    }
}
