package com.studentos.repository;

import com.studentos.entity.Goal;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface GoalRepository extends JpaRepository<Goal, Long> {
    List<Goal> findByStudentIdOrderByCreatedAtDesc(Long studentId);
    List<Goal> findByStudentIdAndStatus(Long studentId, Goal.GoalStatus status);
}
