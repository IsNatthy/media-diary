package com.example.backend.dto.request;

import lombok.Data;

@Data
public class UserRequest {

    private String username;
    private String email;
    private String password;
    private String birthday;
    private String bio;
    private String avatarUrl;

    private String createdAt;
}
