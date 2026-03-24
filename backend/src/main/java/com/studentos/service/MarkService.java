package com.studentos.service;

import com.studentos.dto.MarkRequest;
import com.studentos.entity.*;
import com.studentos.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@SuppressWarnings({"unused", "null"})
public class MarkService {

    private final MarkRepository markRepository;
    private final StudentRepository studentRepository;
    private final SubjectRepository subjectRepository;
    private final UserRepository userRepository;
    private final ActivityLogRepository activityLogRepository;

    @Transactional
    public Mark addMark(MarkRequest request, Long facultyUserId) {
        Student student = studentRepository.findById(request.getStudentId())
                .orElseThrow(() -> new RuntimeException("Student not found"));
        Subject subject = subjectRepository.findById(request.getSubjectId())
                .orElseThrow(() -> new RuntimeException("Subject not found"));
        User faculty = userRepository.findById(facultyUserId)
                .orElseThrow(() -> new RuntimeException("Faculty not found"));

        Mark mark = Mark.builder()
                .student(student)
                .subject(subject)
                .examType(request.getExamType())
                .maxMarks(request.getMaxMarks())
                .obtainedMarks(request.getObtainedMarks())
                .markedBy(faculty)
                .build();

        mark = markRepository.save(mark);

        // Log activity
        double pct = (request.getObtainedMarks() / request.getMaxMarks()) * 100;
        activityLogRepository.save(ActivityLog.builder()
                .student(student)
                .type("MARKS")
                .description(String.format("Scored %.1f/%.1f (%.0f%%) in %s - %s",
                        request.getObtainedMarks(), request.getMaxMarks(), pct,
                        subject.getName(), request.getExamType()))
                .build());

        return mark;
    }

    public List<Mark> getByStudent(Long studentId) {
        return markRepository.findByStudentId(studentId);
    }

    public List<Mark> getByStudentAndSubject(Long studentId, Long subjectId) {
        return markRepository.findByStudentIdAndSubjectId(studentId, subjectId);
    }

    public Map<String, Object> getMarksStats(Long studentId) {
        List<Mark> marks = markRepository.findByStudentId(studentId);
        Double avgPct = markRepository.getAveragePercentageByStudentId(studentId);

        Map<String, Object> stats = new HashMap<>();
        stats.put("totalExams", marks.size());
        stats.put("averagePercentage", avgPct != null ? Math.round(avgPct * 100.0) / 100.0 : 0);

        // Subject-wise breakdown
        Map<String, List<Mark>> bySubject = marks.stream()
                .collect(Collectors.groupingBy(m -> m.getSubject().getName()));
        List<Map<String, Object>> subjectStats = new ArrayList<>();
        bySubject.forEach((subjectName, subjectMarks) -> {
            double total = subjectMarks.stream().mapToDouble(Mark::getObtainedMarks).sum();
            double max = subjectMarks.stream().mapToDouble(Mark::getMaxMarks).sum();
            Map<String, Object> entry = new HashMap<>();
            entry.put("subject", subjectName);
            entry.put("totalObtained", total);
            entry.put("totalMax", max);
            entry.put("percentage", max > 0 ? Math.round(total / max * 10000.0) / 100.0 : 0);
            entry.put("examCount", subjectMarks.size());
            subjectStats.add(entry);
        });
        stats.put("subjectWise", subjectStats);
        return stats;
    }
}
