package sn.webg.smartmifin.services.impl;

import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.config.annotation.authentication.builders.AuthenticationManagerBuilder;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import sn.webg.smartmifin.annotations.Journal;
import sn.webg.smartmifin.models.responses.SignInAuthentication;
import sn.webg.smartmifin.repositories.AgentRepository;
import sn.webg.smartmifin.repositories.ProfileRepository;
import sn.webg.smartmifin.repositories.UserRepository;
import sn.webg.smartmifin.security.jwt.TokenProvider;
import sn.webg.smartmifin.services.AuthenticationService;
import sn.webg.smartmifin.tools.ActionType;

@Service
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE)
@Slf4j
public class AuthenticationServiceImpl implements AuthenticationService {

    static final String TOKEN_TYPE = "Bearer";

    final AuthenticationManagerBuilder authenticationManagerBuilder;

    final TokenProvider tokenProvider;
    final UserRepository userRepository;
    final ProfileRepository profileRepository;
    final AgentRepository agentRepository;
    final PasswordEncoder passwordEncoder;

    static final String ACCOUNT_LOCKED = "Ce compte est bloqué: {0}";

    @Override
    @Journal(actionType = ActionType.CONNEXION)
    public SignInAuthentication signIn(String username, String password) {
        UsernamePasswordAuthenticationToken authToken = new UsernamePasswordAuthenticationToken(
                username,
                password);

        Authentication authentication = authenticationManagerBuilder.getObject().authenticate(authToken);
        SecurityContextHolder.getContext().setAuthentication(authentication);
        String accessToken = tokenProvider.createToken(authentication, true);
        return SignInAuthentication
                .builder()
                .tokenType(TOKEN_TYPE)
                .accessToken(accessToken)
                .build();

    }

}
