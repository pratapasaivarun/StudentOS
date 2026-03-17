package com.studentos.repository;

import com.studentos.entity.Mark;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import java.util.List;

public interface MarkRepository extends JpaRepository<Mark, Long> {
    List<Mark> findByStudentId(Long studentId);
    List<Mark> findByStudentIdAndSubjectId(Long studentId, Long subjectId);
    List<Mark> findBySubjectIdAndExamType(Long subjectId, String examType);

    @Query("SELECT AVG(m.obtainedMarks / m.maxMarks * 100) FROM Mark m WHERE m.student.id = :studentId")
    Double getAveragePercentageByStudentId(Long studentId);

    @Query("SELECT AVG(m.obtainedMarks / m.maxMarks * 100) FROM Mark m WHERE m.student.id = :studentId AND m.subject.id = :subjectId")
    Double getAveragePercentageByStudentIdAndSubjectId(Long studentId, Long subjectId);
}
