package com.studentos.repository;

import com.studentos.entity.Subject;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface SubjectRepository extends JpaRepository<Subject, Long> {
    Optional<Subject> findByCode(String code);
    List<Subject> findByDepartment(String department);
    List<Subject> findByDepartmentAndSemester(String department, Integer semester);
}
