package com.studentos.service;

import com.studentos.dto.GoalRequest;
import com.studentos.entity.*;
import com.studentos.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@SuppressWarnings({"unused", "null"})
public class GoalService {

    private final GoalRepository goalRepository;
    private final StudentRepository studentRepository;
    private final ActivityLogRepository activityLogRepository;

    @Transactional
    public Goal createGoal(Long studentId, GoalRequest request) {
        Student student = studentRepository.findById(studentId)
                .orElseThrow(() -> new RuntimeException("Student not found"));

        Goal goal = Goal.builder()
                .student(student)
                .title(request.getTitle())
                .description(request.getDescription())
                .targetValue(request.getTargetValue())
                .currentValue(request.getCurrentValue() != null ? request.getCurrentValue() : 0.0)
                .unit(request.getUnit())
                .deadline(request.getDeadline())
                .status(Goal.GoalStatus.IN_PROGRESS)
                .build();

        goal = goalRepository.save(goal);

        activityLogRepository.save(ActivityLog.builder()
                .student(student)
                .type("GOAL")
                .description("New goal set: " + request.getTitle())
                .build());

        return goal;
    }

    @Transactional
    public Goal updateGoal(Long goalId, GoalRequest request) {
        Goal goal = goalRepository.findById(goalId)
                .orElseThrow(() -> new RuntimeException("Goal not found"));

        if (request.getTitle() != null) goal.setTitle(request.getTitle());
        if (request.getDescription() != null) goal.setDescription(request.getDescription());
        if (request.getTargetValue() != null) goal.setTargetValue(request.getTargetValue());
        if (request.getCurrentValue() != null) goal.setCurrentValue(request.getCurrentValue());
        if (request.getUnit() != null) goal.setUnit(request.getUnit());
        if (request.getDeadline() != null) goal.setDeadline(request.getDeadline());

        // Auto-update status
        if (goal.getCurrentValue() >= goal.getTargetValue()) {
            goal.setStatus(Goal.GoalStatus.COMPLETED);
            activityLogRepository.save(ActivityLog.builder()
                    .student(goal.getStudent())
                    .type("GOAL")
                    .description("Goal completed: " + goal.getTitle() + " 🎉")
                    .build());
        }

        return goalRepository.save(goal);
    }

    public List<Goal> getByStudent(Long studentId) {
        return goalRepository.findByStudentIdOrderByCreatedAtDesc(studentId);
    }

    public void deleteGoal(Long goalId) {
        goalRepository.deleteById(goalId);
    }
}
