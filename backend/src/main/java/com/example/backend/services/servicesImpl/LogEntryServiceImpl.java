package com.example.backend.services.servicesImpl;

import com.example.backend.dto.request.LogEntryRequest;
import com.example.backend.dto.response.LogEntryResponse;
import com.example.backend.entities.LogEntry;
import com.example.backend.entities.Movie;
import com.example.backend.entities.User;
import com.example.backend.mapper.LogEntryMapper;
import com.example.backend.repositories.LogEntryRepository;
import com.example.backend.repositories.MovieRepository;
import com.example.backend.repositories.UserRepository;
import com.example.backend.services.LogEntryService;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.PathVariable;

import java.util.List;

@Service
public class LogEntryServiceImpl implements LogEntryService {

    private final LogEntryRepository logEntryRepository;
    private final MovieRepository movieRepository;
    private final UserRepository userRepository;
    private final LogEntryMapper logEntryMapper;

    public  LogEntryServiceImpl(LogEntryRepository logEntryRepository, MovieRepository movieRepository, LogEntryMapper logEntryMapper, UserRepository userRepository) {
        this.logEntryRepository = logEntryRepository;
        this.movieRepository = movieRepository;
        this.logEntryMapper = logEntryMapper;
        this.userRepository = userRepository;
    }

    @Override
    public LogEntryResponse createLogEntry(LogEntryRequest request) {

        User user = userRepository.findById(request.getUserId())
                .orElseThrow(() ->  new RuntimeException("User with id " + request.getUserId() + " not found"));

        Movie movie = movieRepository.findById(request.getMovieId())
                .orElseThrow(() ->  new RuntimeException("Movie with id " + request.getMovieId() + " not found"));

        LogEntry logEntry = logEntryMapper.requestToEntity(request);

        logEntry.setUser(user);
        logEntry.setMovie(movie);

        LogEntry savedLog = logEntryRepository.save(logEntry);

        return  logEntryMapper.entityToResponse(savedLog);
    }

    @Override
    public LogEntryResponse updateLogEntry(Long id, LogEntryRequest logEntryRequest) {
        LogEntry existingLog = logEntryRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("review not found"));

        existingLog.setBody(logEntryRequest.getBody());
        existingLog.setRating(logEntryRequest.getRating());
        existingLog.setDateWatched(logEntryRequest.getDateWatched());
        existingLog.setRewatch(logEntryRequest.getIsRewatch());

        return  logEntryMapper.entityToResponse(logEntryRepository.save(existingLog));
    }

    @Override
    public List<LogEntryResponse> getLogEntryByUserId(Long userId) {
        return logEntryRepository.findByUserId(userId).stream()
                .map(logEntryMapper::entityToResponse)
                .toList();
    }

    @Override
    public void deleteLogEntry(@PathVariable("tmdbId") Long id) {
        if (!logEntryRepository.existsById(id)) {
            throw new RuntimeException("Log entry with id " + id + " not found");
        }
        logEntryRepository.deleteById(id);
    }

}
