package com.sms.student_management_system.service;

import com.sms.student_management_system.entity.Student;
import com.sms.student_management_system.repository.StudentRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class StudentService {

    private final StudentRepository studentRepository;

    public StudentService(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    public Student addStudent(Student student) {

        if (studentRepository.existsByRollNo(student.getRollNo())) {
            throw new RuntimeException("Roll Number already exists!");
        }

        return studentRepository.save(student);
    }

    public Student getStudentById(Long id) {
        return studentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Student not found"));
    }

    public Student updateStudent(Long id, Student student) {
        Student existingStudent = getStudentById(id);

        if (!existingStudent.getRollNo().equals(student.getRollNo())
                && studentRepository.existsByRollNo(student.getRollNo())) {
            throw new RuntimeException("Roll Number already exists!");
        }

        existingStudent.setRollNo(student.getRollNo());
        existingStudent.setName(student.getName());
        existingStudent.setEmail(student.getEmail());
        existingStudent.setDepartment(student.getDepartment());
        existingStudent.setYear(student.getYear());
        existingStudent.setStatus(student.getStatus());

        return studentRepository.save(existingStudent);
    }

    public void deleteStudent(Long id) {
        studentRepository.deleteById(id);
    }
}