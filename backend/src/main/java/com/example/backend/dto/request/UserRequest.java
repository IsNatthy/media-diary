package com.example.backend.dto.request;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Data;

@Data
public class UserRequest {

    private String username;
    private String email;
    private String birthday;
    private String bio;
    @JsonProperty("avatar_url")
    private String avatarUrl;
    private String password;
    private String createdAt;
}
