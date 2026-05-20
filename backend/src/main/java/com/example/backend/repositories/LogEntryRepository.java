package com.example.backend.repositories;

import com.example.backend.dto.response.LogEntryResponse;
import com.example.backend.entities.LogEntry;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface LogEntryRepository extends JpaRepository<LogEntry,Long> {
    List<LogEntry> findByUserId(Long userId);
}
