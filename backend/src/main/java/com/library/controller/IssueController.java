package com.library.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.library.model.Book;
import com.library.model.Issue;
import com.library.repository.BookRepository;
import com.library.repository.IssueRepository;

@RestController
@RequestMapping("/api/issues")
@CrossOrigin(origins = "*")
public class IssueController {

    @Autowired
    private IssueRepository issueRepository;

    @Autowired
    private BookRepository bookRepository;

    // Get all issues
    @GetMapping
    public List<Issue> getAllIssues() {
        return issueRepository.findAll();
    }

    // Issue Book
    @PostMapping
    public Issue issueBook(@RequestBody Issue issue) {

        Book book = bookRepository.findById(issue.getBookId())
                .orElseThrow(() -> new RuntimeException("Book sapadla nahi!"));

        // Quantity check
        if (book.getQuantity() <= 0) {
            throw new RuntimeException("Book available nahi!");
        }

        // Quantity -1
        book.setQuantity(book.getQuantity() - 1);
        bookRepository.save(book);

        // Save issue
        return issueRepository.save(issue);
    }

    // Return Book
    @PutMapping("/return")
    public Issue returnBook(
            @RequestParam String studentName,
            @RequestParam Long bookId) {

        Issue issue = issueRepository
                .findFirstByStudentNameAndBookIdAndReturnedFalseOrderByIdDesc(
                        studentName,
                        bookId
                )
                .orElseThrow(() ->
                        new RuntimeException("Active issue sapadla nahi!")
                );

        // Find book
        Book book = bookRepository.findById(bookId)
                .orElseThrow(() -> new RuntimeException("Book sapadla nahi!"));

        // Quantity +1
        book.setQuantity(book.getQuantity() + 1);
        bookRepository.save(book);

        // Mark as returned
        issue.setReturned(true);

        return issueRepository.save(issue);
    }
}