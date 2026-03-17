package com.studentos.repository;

import com.studentos.entity.Remark;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface RemarkRepository extends JpaRepository<Remark, Long> {
    List<Remark> findByStudentIdOrderByCreatedAtDesc(Long studentId);
    List<Remark> findByStudentIdAndType(Long studentId, String type);
}
