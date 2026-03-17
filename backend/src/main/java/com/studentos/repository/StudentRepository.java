package com.studentos.repository;

import com.studentos.entity.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import java.util.List;
import java.util.Optional;

public interface StudentRepository extends JpaRepository<Student, Long> {
    Optional<Student> findByUserId(Long userId);
    Optional<Student> findByEnrollmentNo(String enrollmentNo);
    List<Student> findByDepartment(String department);
    List<Student> findByDepartmentAndSemester(String department, Integer semester);

    @Query("SELECT s FROM Student s WHERE LOWER(s.user.fullName) LIKE LOWER(CONCAT('%', :search, '%')) " +
           "OR LOWER(s.enrollmentNo) LIKE LOWER(CONCAT('%', :search, '%'))")
    List<Student> searchStudents(String search);
}
