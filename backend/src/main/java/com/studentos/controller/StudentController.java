package com.studentos.controller;

import com.studentos.dto.*;
import com.studentos.entity.*;
import com.studentos.repository.StudentRepository;
import com.studentos.service.*;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/student")
@RequiredArgsConstructor
public class StudentController {

    private final StudentService studentService;
    private final AttendanceService attendanceService;
    private final MarkService markService;
    private final RemarkService remarkService;
    private final HealthScoreService healthScoreService;
    private final InsightService insightService;
    private final GoalService goalService;
    private final StudentRepository studentRepository;
    private final com.studentos.repository.ActivityLogRepository activityLogRepository;

    @GetMapping("/profile")
    public ResponseEntity<?> getMyProfile(@AuthenticationPrincipal User user) {
        try {
            return ResponseEntity.ok(studentService.getStudentByUserId(user.getId()));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @GetMapping("/profile/{studentId}")
    public ResponseEntity<?> getProfile(@PathVariable Long studentId) {
        return ResponseEntity.ok(studentService.getStudentProfile(studentId));
    }

    @GetMapping("/attendance")
    public ResponseEntity<?> getMyAttendance(@AuthenticationPrincipal User user) {
        Student student = studentRepository.findByUserId(user.getId())
                .orElseThrow(() -> new RuntimeException("Student not found"));
        return ResponseEntity.ok(attendanceService.getSubjectWiseAttendance(student.getId()));
    }

    @GetMapping("/attendance/stats")
    public ResponseEntity<?> getMyAttendanceStats(@AuthenticationPrincipal User user) {
        Student student = studentRepository.findByUserId(user.getId())
                .orElseThrow(() -> new RuntimeException("Student not found"));
        return ResponseEntity.ok(attendanceService.getAttendanceStats(student.getId()));
    }

    @GetMapping("/marks")
    public ResponseEntity<?> getMyMarks(@AuthenticationPrincipal User user) {
        Student student = studentRepository.findByUserId(user.getId())
                .orElseThrow(() -> new RuntimeException("Student not found"));
        return ResponseEntity.ok(markService.getByStudent(student.getId()));
    }

    @GetMapping("/marks/stats")
    public ResponseEntity<?> getMyMarksStats(@AuthenticationPrincipal User user) {
        Student student = studentRepository.findByUserId(user.getId())
                .orElseThrow(() -> new RuntimeException("Student not found"));
        return ResponseEntity.ok(markService.getMarksStats(student.getId()));
    }

    @GetMapping("/remarks")
    public ResponseEntity<?> getMyRemarks(@AuthenticationPrincipal User user) {
        Student student = studentRepository.findByUserId(user.getId())
                .orElseThrow(() -> new RuntimeException("Student not found"));
        return ResponseEntity.ok(remarkService.getByStudent(student.getId()));
    }

    @GetMapping("/health-score")
    public ResponseEntity<?> getMyHealthScore(@AuthenticationPrincipal User user) {
        Student student = studentRepository.findByUserId(user.getId())
                .orElseThrow(() -> new RuntimeException("Student not found"));
        return ResponseEntity.ok(healthScoreService.calculateHealthScore(student.getId()));
    }

    @GetMapping("/insights")
    public ResponseEntity<?> getMyInsights(@AuthenticationPrincipal User user) {
        Student student = studentRepository.findByUserId(user.getId())
                .orElseThrow(() -> new RuntimeException("Student not found"));
        return ResponseEntity.ok(insightService.generateInsights(student.getId()));
    }

    @GetMapping("/timeline")
    public ResponseEntity<?> getMyTimeline(@AuthenticationPrincipal User user) {
        Student student = studentRepository.findByUserId(user.getId())
                .orElseThrow(() -> new RuntimeException("Student not found"));
        return ResponseEntity.ok(activityLogRepository.findTop20ByStudentIdOrderByCreatedAtDesc(student.getId()));
    }

    // --- Goals ---
    @GetMapping("/goals")
    public ResponseEntity<?> getMyGoals(@AuthenticationPrincipal User user) {
        Student student = studentRepository.findByUserId(user.getId())
                .orElseThrow(() -> new RuntimeException("Student not found"));
        return ResponseEntity.ok(goalService.getByStudent(student.getId()));
    }

    @PostMapping("/goals")
    public ResponseEntity<?> createGoal(@RequestBody GoalRequest request,
                                         @AuthenticationPrincipal User user) {
        try {
            Student student = studentRepository.findByUserId(user.getId())
                    .orElseThrow(() -> new RuntimeException("Student not found"));
            Goal goal = goalService.createGoal(student.getId(), request);
            return ResponseEntity.ok(goal);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @PutMapping("/goals/{goalId}")
    public ResponseEntity<?> updateGoal(@PathVariable Long goalId, @RequestBody GoalRequest request) {
        try {
            return ResponseEntity.ok(goalService.updateGoal(goalId, request));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @DeleteMapping("/goals/{goalId}")
    public ResponseEntity<?> deleteGoal(@PathVariable Long goalId) {
        goalService.deleteGoal(goalId);
        return ResponseEntity.ok(Map.of("message", "Goal deleted"));
    }
}
