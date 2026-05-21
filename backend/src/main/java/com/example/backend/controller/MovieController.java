package com.example.backend.controller;

import com.example.backend.dto.response.MovieResponse;
import com.example.backend.services.MovieService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/movie")
public class MovieController {

    private final MovieService movieService;

    public MovieController(MovieService movieService) {
        this.movieService = movieService;
    }

    @PostMapping("/sync/{tmdbId}")
    public ResponseEntity<MovieResponse> syncMovies(@PathVariable("tmdbId") Long tmdbId){
        return ResponseEntity.ok(movieService.saveMovieFromTmdb(tmdbId));
    }

    @GetMapping("/sync/get/{tmdbId}")
    public ResponseEntity<MovieResponse> getMovies(@PathVariable("tmdbId") Long id){
        return ResponseEntity.ok(movieService.getMovieById(id));
    }

    @DeleteMapping("{id}")
    public ResponseEntity<MovieResponse> deleteMovie(@PathVariable Long id){
        movieService.deleteMovieById(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/all")
    public ResponseEntity<org.springframework.data.domain.Page<MovieResponse>> getAllMovies(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        return ResponseEntity.ok(movieService.getAllMovies(page, size));
    }

}
