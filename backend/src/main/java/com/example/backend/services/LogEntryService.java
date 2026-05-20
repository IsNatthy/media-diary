package com.example.backend.services;

import com.example.backend.dto.request.LogEntryRequest;
import com.example.backend.dto.response.LogEntryResponse;
import org.springframework.web.bind.annotation.PathVariable;

import java.util.List;

public interface LogEntryService {

    LogEntryResponse createLogEntry(LogEntryRequest logEntryRequest);

    LogEntryResponse updateLogEntry(Long id, LogEntryRequest logEntryRequest);

    List<LogEntryResponse> getLogEntryByUserId(Long userId);

    void deleteLogEntry(@PathVariable("tmdbId") Long id);

}
