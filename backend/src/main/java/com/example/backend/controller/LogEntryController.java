package com.example.backend.controller;

import com.example.backend.dto.request.LogEntryRequest;
import com.example.backend.dto.response.LogEntryResponse;
import com.example.backend.services.LogEntryService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/logentry")
public class LogEntryController {

    private final LogEntryService logEntryService;

    public LogEntryController(LogEntryService logEntryService) {
        this.logEntryService = logEntryService;
    }

    @PostMapping
    public ResponseEntity<LogEntryResponse> createLogEntry(@RequestBody LogEntryRequest request) {
        return new ResponseEntity<>(logEntryService.createLogEntry(request), HttpStatus.CREATED);
    }

    @PutMapping("/{id}")
    public ResponseEntity<LogEntryResponse> updateLogEntry(@PathVariable Long id, @RequestBody LogEntryRequest request) {
        return ResponseEntity.ok(logEntryService.updateLogEntry(id, request));
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<List<LogEntryResponse>> getLogEntriesByUserId(@PathVariable Long userId) {
        return ResponseEntity.ok(logEntryService.getLogEntryByUserId(userId));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteLogEntry(@PathVariable Long id) {
        logEntryService.deleteLogEntry(id);
        return ResponseEntity.noContent().build();
    }
}
