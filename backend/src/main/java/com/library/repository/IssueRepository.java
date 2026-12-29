package com.library.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import com.library.model.Issue;

public interface IssueRepository extends JpaRepository<Issue, Long> {

    Optional<Issue> findFirstByStudentNameAndBookIdAndReturnedFalseOrderByIdDesc(
            String studentName,
            Long bookId
    );
}