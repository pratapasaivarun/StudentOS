package com.studentos.controller;

import com.studentos.dto.*;
import com.studentos.entity.*;
import com.studentos.service.*;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/faculty")
@RequiredArgsConstructor
public class FacultyController {

    private final AttendanceService attendanceService;
    private final MarkService markService;
    private final RemarkService remarkService;
    private final StudentService studentService;

    // --- Attendance ---
    @PostMapping("/attendance")
    public ResponseEntity<?> markAttendance(@RequestBody AttendanceRequest request,
                                             @AuthenticationPrincipal User user) {
        try {
            List<Attendance> result = attendanceService.markAttendance(request, user.getId());
            return ResponseEntity.ok(Map.of("message", "Attendance marked successfully", "count", result.size()));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @GetMapping("/attendance/student/{studentId}")
    public ResponseEntity<?> getStudentAttendance(@PathVariable Long studentId) {
        return ResponseEntity.ok(attendanceService.getByStudent(studentId));
    }

    @GetMapping("/attendance/stats/{studentId}")
    public ResponseEntity<?> getAttendanceStats(@PathVariable Long studentId) {
        return ResponseEntity.ok(attendanceService.getAttendanceStats(studentId));
    }

    // --- Marks ---
    @PostMapping("/marks")
    public ResponseEntity<?> addMark(@RequestBody MarkRequest request,
                                      @AuthenticationPrincipal User user) {
        try {
            Mark mark = markService.addMark(request, user.getId());
            return ResponseEntity.ok(Map.of("message", "Marks added successfully", "id", mark.getId()));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @GetMapping("/marks/student/{studentId}")
    public ResponseEntity<?> getStudentMarks(@PathVariable Long studentId) {
        return ResponseEntity.ok(markService.getByStudent(studentId));
    }

    // --- Remarks ---
    @PostMapping("/remarks")
    public ResponseEntity<?> addRemark(@RequestBody RemarkRequest request,
                                        @AuthenticationPrincipal User user) {
        try {
            Remark remark = remarkService.addRemark(request, user.getId());
            return ResponseEntity.ok(Map.of("message", "Remark added successfully", "id", remark.getId()));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @GetMapping("/remarks/student/{studentId}")
    public ResponseEntity<?> getStudentRemarks(@PathVariable Long studentId) {
        return ResponseEntity.ok(remarkService.getByStudent(studentId));
    }

    // --- Students ---
    @GetMapping("/students")
    public ResponseEntity<?> getAllStudents() {
        return ResponseEntity.ok(studentService.getAllStudents());
    }

    @GetMapping("/students/search")
    public ResponseEntity<?> searchStudents(@RequestParam String q) {
        return ResponseEntity.ok(studentService.searchStudents(q));
    }
}
