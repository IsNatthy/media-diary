package com.example.backend.services;

import com.example.backend.dto.request.UserMovieRequest;
import com.example.backend.dto.response.UserMovieResponse;

import java.util.List;

public interface UserMovieService {

    UserMovieResponse addUserMovie(UserMovieRequest request);

    UserMovieResponse updateState(Long id, String state);

    void deleteUserMovie(Long id);

    List<UserMovieResponse> getUserMoviesByUserId(Long userId);

}
