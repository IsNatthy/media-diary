package com.example.backend.services;

import com.example.backend.dto.response.MovieResponse;

public interface MovieService {

    MovieResponse saveMovieFromTmdb(Long Tmdb);

    MovieResponse getMovieById(Long id);

    MovieResponse updateMovieState(Long id, Boolean status);

    void deleteMovieById(Long id);

    org.springframework.data.domain.Page<MovieResponse> getAllMovies(int page, int size);
}
