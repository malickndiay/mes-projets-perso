package sn.webg.smartmifin.services;

import sn.webg.smartmifin.models.responses.SignInAuthentication;

public interface AuthenticationService {
    SignInAuthentication signIn(String username, String password);
}
