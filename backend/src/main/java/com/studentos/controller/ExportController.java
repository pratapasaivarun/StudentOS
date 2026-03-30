package com.studentos.controller;

import com.studentos.entity.*;
import com.studentos.repository.*;
import com.opencsv.CSVWriter;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.io.StringWriter;
import java.util.List;

@RestController
@RequestMapping("/api/export")
@RequiredArgsConstructor
public class ExportController {

    private final StudentRepository studentRepository;
    private final AttendanceRepository attendanceRepository;
    private final MarkRepository markRepository;

    @GetMapping("/students")
    public ResponseEntity<byte[]> exportStudents() throws java.io.IOException {
        List<Student> students = studentRepository.findAll();
        StringWriter sw = new StringWriter();
        try (CSVWriter writer = new CSVWriter(sw)) {
            writer.writeNext(new String[]{"ID", "Name", "Enrollment No", "Department", "Semester", "Section", "Email"});
            for (Student s : students) {
                writer.writeNext(new String[]{
                        s.getId().toString(),
                        s.getUser().getFullName(),
                        s.getEnrollmentNo(),
                        s.getDepartment(),
                        s.getSemester() != null ? s.getSemester().toString() : "",
                        s.getSection(),
                        s.getUser().getEmail()
                });
            }
        }
        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=students.csv")
                .contentType(MediaType.parseMediaType("text/csv"))
                .body(sw.toString().getBytes());
    }

    @GetMapping("/attendance/{studentId}")
    public ResponseEntity<byte[]> exportAttendance(@PathVariable Long studentId) throws java.io.IOException {
        List<Attendance> records = attendanceRepository.findByStudentId(studentId);
        StringWriter sw = new StringWriter();
        try (CSVWriter writer = new CSVWriter(sw)) {
            writer.writeNext(new String[]{"Date", "Subject", "Status"});
            for (Attendance a : records) {
                writer.writeNext(new String[]{
                        a.getDate().toString(),
                        a.getSubject().getName(),
                        a.getStatus().name()
                });
            }
        }
        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=attendance.csv")
                .contentType(MediaType.parseMediaType("text/csv"))
                .body(sw.toString().getBytes());
    }

    @GetMapping("/marks/{studentId}")
    public ResponseEntity<byte[]> exportMarks(@PathVariable Long studentId) throws java.io.IOException {
        List<Mark> marks = markRepository.findByStudentId(studentId);
        StringWriter sw = new StringWriter();
        try (CSVWriter writer = new CSVWriter(sw)) {
            writer.writeNext(new String[]{"Subject", "Exam Type", "Obtained", "Max", "Percentage"});
            for (Mark m : marks) {
                double pct = m.getMaxMarks() > 0 ? m.getObtainedMarks() / m.getMaxMarks() * 100 : 0;
                writer.writeNext(new String[]{
                        m.getSubject().getName(),
                        m.getExamType(),
                        String.valueOf(m.getObtainedMarks()),
                        String.valueOf(m.getMaxMarks()),
                        String.format("%.1f", pct)
                });
            }
        }
        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=marks.csv")
                .contentType(MediaType.parseMediaType("text/csv"))
                .body(sw.toString().getBytes());
    }
}
