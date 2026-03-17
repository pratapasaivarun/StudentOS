package com.studentos.repository;

import com.studentos.entity.ActivityLog;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ActivityLogRepository extends JpaRepository<ActivityLog, Long> {
    List<ActivityLog> findByStudentIdOrderByCreatedAtDesc(Long studentId);
    List<ActivityLog> findTop20ByStudentIdOrderByCreatedAtDesc(Long studentId);
    List<ActivityLog> findByStudentIdAndType(Long studentId, String type);
}
