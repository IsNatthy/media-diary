package com.example.backend.controller;

import com.example.backend.dto.request.UserMovieRequest;
import com.example.backend.dto.response.UserMovieResponse;
import com.example.backend.services.UserMovieService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/usermovie")
public class UserMovieController {

    private final UserMovieService userMovieService;

    public UserMovieController(UserMovieService userMovieService) {
        this.userMovieService = userMovieService;
    }

    @PostMapping
    public ResponseEntity<UserMovieResponse> addUserMovie(@RequestBody UserMovieRequest request) {
        return new ResponseEntity<>(userMovieService.addUserMovie(request), HttpStatus.CREATED);
    }

    @PatchMapping("/{id}/state")
    public ResponseEntity<UserMovieResponse> updateState(@PathVariable Long id, @RequestParam String state) {
        return ResponseEntity.ok(userMovieService.updateState(id, state));
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<List<UserMovieResponse>> getUserMoviesByUserId(@PathVariable Long userId) {
        return ResponseEntity.ok(userMovieService.getUserMoviesByUserId(userId));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteUserMovie(@PathVariable Long id) {
        userMovieService.deleteUserMovie(id);
        return ResponseEntity.noContent().build();
    }

    @DeleteMapping("/user/{userId}/movie/{movieId}")
    public ResponseEntity<Void> deleteUserMovieByUserIdAndMovieId(@PathVariable Long userId, @PathVariable Long movieId) {
        userMovieService.deleteUserMovieByUserIdAndMovieId(userId, movieId);
        return ResponseEntity.noContent().build();
    }
}
