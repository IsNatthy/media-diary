package com.example.backend.services.servicesImpl;

import com.example.backend.dto.request.UserMovieRequest;
import com.example.backend.dto.response.UserMovieResponse;
import com.example.backend.entities.Movie;
import com.example.backend.entities.User;
import com.example.backend.entities.UserMovie;
import com.example.backend.mapper.UserMovieMapper;
import com.example.backend.repositories.MovieRepository;
import com.example.backend.repositories.UserMovieRepository;
import com.example.backend.repositories.UserRepository;
import com.example.backend.services.UserMovieService;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class UserMovieServiceImpl implements UserMovieService {

    private final UserMovieRepository userMovieRepository;
    private final UserRepository userRepository;
    private final MovieRepository movieRepository;
    private final UserMovieMapper userMovieMapper;

    public UserMovieServiceImpl(UserMovieRepository userMovieRepository, UserRepository userRepository, MovieRepository movieRepository, UserMovieMapper userMovieMapper) {
        this.userMovieRepository = userMovieRepository;
        this.userRepository = userRepository;
        this.movieRepository = movieRepository;
        this.userMovieMapper = userMovieMapper;
    }

    @Override
    public UserMovieResponse addUserMovie(UserMovieRequest request) {
        User user = userRepository.findById(request.getUserId())
                .orElseThrow(() -> new RuntimeException("User not found with id" + request.getUserId()));

        Movie movie = movieRepository.findById(request.getMovieId())
                .orElseThrow(() -> new RuntimeException("Movie not found with id" + request.getMovieId()));

        // Validar que no existe duplicado (user + movie + state)
        boolean exists = userMovieRepository.existsByUserIdAndMovieIdAndState(
                request.getUserId(),
                request.getMovieId(),
                request.getState()
        );
        if (exists) {
            throw new RuntimeException("Movie already exists for this user in this state");
        }

        UserMovie userMovie = userMovieMapper.requestToEntity(request);
        userMovie.setUser(user);
        userMovie.setMovie(movie);

        return userMovieMapper.entityToResponse(userMovieRepository.save(userMovie));
    }

    @Override
    public UserMovieResponse updateState(Long id,  String state) {
        UserMovie userMovie = userMovieRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found with id" + id));

        userMovie.setState(state);
        return userMovieMapper.entityToResponse(userMovieRepository.save(userMovie));
    }

    @Override
    public void deleteUserMovie(Long id) {
        if (!userMovieRepository.existsById(id)) throw new RuntimeException("User not found with id" + id);
        userMovieRepository.deleteById(id);
    }

    @Override
    public void deleteUserMovieByUserIdAndMovieId(Long userId, Long movieId) {
        UserMovie userMovie = userMovieRepository.findByUserIdAndMovieId(userId, movieId)
                .orElseThrow(() -> new RuntimeException("UserMovie not found for user " + userId + " and movie " + movieId));
        userMovieRepository.delete(userMovie);
    }

    @Override
    public List<UserMovieResponse> getUserMoviesByUserId(Long userId) {
        return userMovieRepository.findByUserId(userId).stream()
                .map(userMovieMapper::entityToResponse)
                .toList();

    }

}
