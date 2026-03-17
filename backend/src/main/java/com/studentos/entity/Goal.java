package com.studentos.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "goals")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Goal {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "student_id", nullable = false)
    private Student student;

    @Column(nullable = false)
    private String title;

    private String description;

    @Column(nullable = false)
    private Double targetValue;

    @Column(nullable = false)
    private Double currentValue;

    private String unit; // e.g., "%", "marks", "hours"

    private LocalDate deadline;

    @Enumerated(EnumType.STRING)
    private GoalStatus status;

    private LocalDateTime createdAt;

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        if (status == null) status = GoalStatus.IN_PROGRESS;
        if (currentValue == null) currentValue = 0.0;
    }

    public enum GoalStatus {
        IN_PROGRESS, COMPLETED, MISSED
    }
}
