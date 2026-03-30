package com.studentos.config;

import com.studentos.entity.*;
import com.studentos.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final StudentRepository studentRepository;
    private final SubjectRepository subjectRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        if (userRepository.count() == 0) {
            // Create Admin
            User admin = new User();
            admin.setUsername("admin");
            admin.setPassword(passwordEncoder.encode("admin123"));
            admin.setFullName("System Admin");
            admin.setEmail("admin@studentos.com");
            admin.setRole(Role.ADMIN);
            userRepository.save(admin);

            // Create Faculty
            User faculty = new User();
            faculty.setUsername("faculty");
            faculty.setPassword(passwordEncoder.encode("faculty123"));
            faculty.setFullName("Dr. Anurag Sharma");
            faculty.setEmail("anurag@studentos.com");
            faculty.setRole(Role.FACULTY);
            faculty.setDepartment("Computer Science");
            userRepository.save(faculty);

            // Create Student User
            User studentUser = new User();
            studentUser.setUsername("student");
            studentUser.setPassword(passwordEncoder.encode("student123"));
            studentUser.setFullName("John Doe");
            studentUser.setEmail("john@example.com");
            studentUser.setRole(Role.STUDENT);
            studentUser.setDepartment("Computer Science");
            userRepository.save(studentUser);

            // Create Student Profile
            Student student = new Student();
            student.setUser(studentUser);
            student.setEnrollmentNo("STU001");
            student.setSemester(4);
            student.setSection("A");
            student.setDepartment("Computer Science");
            studentRepository.save(student);

            // Create some Subjects
            createSubject("CS101", "Data Structures", 4, "Computer Science", 40);
            createSubject("CS102", "Algorithms", 4, "Computer Science", 45);
            createSubject("CS103", "Database Systems", 4, "Computer Science", 38);
            createSubject("CS104", "Mathematics", 4, "Computer Science", 42);
            
            System.out.println("✅ Initial data seeded successfully!");
        }
    }

    private void createSubject(String code, String name, Integer sem, String dept, Integer totalClasses) {
        Subject subject = new Subject();
        subject.setCode(code);
        subject.setName(name);
        subject.setSemester(sem);
        subject.setDepartment(dept);
        subject.setTotalClasses(totalClasses);
        subjectRepository.save(subject);
    }
}
