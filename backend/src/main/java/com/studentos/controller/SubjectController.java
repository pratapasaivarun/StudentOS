package com.studentos.controller;

import com.studentos.entity.Subject;
import com.studentos.repository.SubjectRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.Objects;

@RestController
@RequestMapping("/api/subjects")
@RequiredArgsConstructor
public class SubjectController {

    private final SubjectRepository subjectRepository;

    @GetMapping
    public ResponseEntity<?> getAll() {
        return ResponseEntity.ok(subjectRepository.findAll());
    }

    @PostMapping
    public ResponseEntity<?> create(@RequestBody Subject subject) {
        try {
            return ResponseEntity.ok(subjectRepository.save(Objects.requireNonNull(subject)));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @GetMapping("/department/{dept}")
    public ResponseEntity<?> getByDepartment(@PathVariable String dept) {
        return ResponseEntity.ok(subjectRepository.findByDepartment(dept));
    }
}
