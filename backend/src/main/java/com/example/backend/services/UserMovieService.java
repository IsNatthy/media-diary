package com.example.backend.services;

import com.example.backend.dto.request.UserMovieRequest;
import com.example.backend.dto.response.UserMovieResponse;

import java.util.List;

public interface UserMovieService {

    UserMovieResponse addUserMovie(UserMovieRequest request);

    UserMovieResponse updateState(Long id, String state);

    void deleteUserMovie(Long id);

    void deleteUserMovieByUserIdAndMovieId(Long userId, Long movieId);

    List<UserMovieResponse> getUserMoviesByUserId(Long userId);

}
