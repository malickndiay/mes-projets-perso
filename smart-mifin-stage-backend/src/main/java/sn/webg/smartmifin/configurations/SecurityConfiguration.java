package sn.webg.smartmifin.configurations;

import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Profile;
import org.springframework.security.config.annotation.method.configuration.EnableGlobalMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.filter.CorsFilter;
import sn.webg.smartmifin.repositories.UserRepository;
import sn.webg.smartmifin.security.WebSecurityManager;
import sn.webg.smartmifin.security.jwt.JWTConfigurer;
import sn.webg.smartmifin.security.jwt.TokenProvider;

@Configuration
@EnableWebSecurity
@Profile(value = "!test")
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE)
@EnableGlobalMethodSecurity(prePostEnabled = true, securedEnabled = true)
public class SecurityConfiguration {
    final TokenProvider tokenProvider;
    final UserRepository userRepository;
    final CorsFilter corsFilter;
    final WebSecurityManager webSecurityManager;

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http
                .httpBasic().disable()
                .csrf().disable() // CSRF protection désactivée pour API RESTful sans éta
                .addFilterBefore(corsFilter, UsernamePasswordAuthenticationFilter.class)
                .authorizeRequests()
                .antMatchers("/v2/api-docs",
                        "/configuration/ui",
                        "/swagger-resources/**",
                        "/swagger-ui/**",
                        "/v3/api-docs",
                        "/v3/api-docs/**",
                        "/configuration/security",
                        "/swagger-ui.html",
                        "/manage/**",
                        "/api/*/v3/api-docs",
                        "/api/v3/api-docs/**",
                        "/api/*/v3/api-docs/**",
                        "/webjars/springfox-swagger-ui/**",
                        "/api/*/v2/api-docs", "/auth/**", "/landingPage/**", "/documents-public/**", "/projet/publish",
                        "/uploads/**", "/public-portail/**",
                        "/ws/**", "/ws/info/**",
                        "/ai/chat")
                .permitAll()
                .and()
                .sessionManagement()
                .sessionCreationPolicy(SessionCreationPolicy.STATELESS) // Confirme que l'application est sans état
                .and()
                .headers().frameOptions().disable() // Permet l'affichage des documents dans des iframes
                .and()
                .apply(securityConfigurerAdapter());
        // Managing apis security access rules
        webSecurityManager.manageSecurityRules(http);

        // With this rules, all the endpoints with no explicit authorization are denied
        // => white list mode
        http.authorizeRequests().anyRequest().denyAll();
        return http.build();
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    private JWTConfigurer securityConfigurerAdapter() {
        return new JWTConfigurer(tokenProvider, userRepository);
    }
}
