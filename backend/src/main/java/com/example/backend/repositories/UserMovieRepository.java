package com.example.backend.repositories;

import com.example.backend.entities.UserMovie;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Arrays;
import java.util.List;

public interface UserMovieRepository extends JpaRepository<UserMovie,Long> {
    List<UserMovie> findByUserId(Long userId);
}
