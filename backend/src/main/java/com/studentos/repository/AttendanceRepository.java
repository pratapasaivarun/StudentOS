package com.studentos.repository;

import com.studentos.entity.Attendance;
import org.springframework.data.jpa.repository.JpaRepository;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface AttendanceRepository extends JpaRepository<Attendance, Long> {
    List<Attendance> findByStudentId(Long studentId);
    List<Attendance> findByStudentIdAndSubjectId(Long studentId, Long subjectId);
    List<Attendance> findByStudentIdAndDateBetween(Long studentId, LocalDate start, LocalDate end);
    List<Attendance> findBySubjectIdAndDate(Long subjectId, LocalDate date);

    long countByStudentIdAndStatus(Long studentId, Attendance.AttendanceStatus status);
    long countByStudentId(Long studentId);
    long countByStudentIdAndSubjectIdAndStatus(Long studentId, Long subjectId, Attendance.AttendanceStatus status);
    long countByStudentIdAndSubjectId(Long studentId, Long subjectId);
    long countByStudentIdAndStatusAndDateBetween(Long studentId, Attendance.AttendanceStatus status, LocalDate start, LocalDate end);
    long countByStudentIdAndDateBetween(Long studentId, LocalDate start, LocalDate end);

    boolean existsByStudentIdAndSubjectIdAndDate(Long studentId, Long subjectId, LocalDate date);
    Optional<Attendance> findByStudentIdAndSubjectIdAndDate(Long studentId, Long subjectId, LocalDate date);
}
