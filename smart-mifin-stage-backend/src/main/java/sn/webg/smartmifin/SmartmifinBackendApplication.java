package sn.webg.smartmifin;

import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.scheduling.annotation.EnableScheduling;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.RestController;
import sn.webg.smartmifin.entities.*;
import sn.webg.smartmifin.entities.enums.Portee;
import sn.webg.smartmifin.models.SecurityPermissions;
import sn.webg.smartmifin.repositories.*;

import java.util.ArrayList;
import java.util.List;

@SpringBootApplication(scanBasePackages = { "sn.webg.smartmifin.*", "com.khoutech.*" })
@EnableScheduling
@Slf4j
@RestController
public class SmartmifinBackendApplication {
    @Autowired
    AgentRepository agentRepository;
    @Autowired
    private PasswordEncoder passwordEncoder;

    public static void main(String[] args) {
        SpringApplication.run(SmartmifinBackendApplication.class, args);
    }

    @Bean
    CommandLineRunner startup(TypeUniteRepository typeUniteRepository, OrganigrammeRepository organigrammeRepository,
            UserRepository userRepository, ProfileRepository profileRepository, AgentRepository agentRepository) {
        return args -> {
            createDirectionGenerale(userRepository, agentRepository, profileRepository, typeUniteRepository,
                    organigrammeRepository);
        };
    }

    private void createDirectionGenerale(UserRepository userRepository, AgentRepository agentRepository,
            ProfileRepository profileRepository, TypeUniteRepository typeUniteRepository,
            OrganigrammeRepository organigrammeRepository) {

        TypeUniteEntity typeUniteEntity = null;
        OrganigrammeEntity unite = null;
        AgentEntity agent = null;
        var users = userRepository.findAll();
        ProfileEntity prof = null;

        var typeUniteOptional = typeUniteRepository.findByCode("DG");
        if (!typeUniteOptional.isPresent()) {
            typeUniteEntity = typeUniteRepository.save(TypeUniteEntity.builder()
                    .libelle("Direction Générale")
                    .code("DG")
                    .parent(null)
                    .build());
        } else {
            typeUniteEntity = typeUniteOptional.get();
        }

        var uniteOptional = organigrammeRepository.findByCode("DG");
        if (!uniteOptional.isPresent()) {
            unite = organigrammeRepository.save(OrganigrammeEntity.builder()
                    .typeUnite(typeUniteEntity)
                    .name("Direction Générale")
                    .code("DG")
                    .niveau(1L)
                    .ordre(0)
                    .organigramme(null)
                    .build());
        } else {
            unite = uniteOptional.get();
            if (unite.getOrdre() == null || !unite.getOrdre().equals(0)) {
                unite.setOrdre(0);
                unite = organigrammeRepository.save(unite);
            }
        }

        if (users.isEmpty()) {
            var profile = profileRepository.findByCode("ROOT_ADMIN");
            if (!profile.isPresent()) {
                List<String> permissions = new ArrayList<>();
                permissions.add(SecurityPermissions.ALL_ACCESS.name());
                prof = ProfileEntity.builder().code("ROOT_ADMIN").libelle("Super admin").portee(Portee.TOUT)
                        .permissions(permissions).build();
                prof = profileRepository.save(prof);
            } else {
                prof = profile.get();
            }
            agent = agentRepository.save(AgentEntity.builder().prenom("Administrateur").unite(unite).build());
            userRepository.save(UserEntity
                    .builder()
                    .agent(agent)
                    .profile(prof)
                    .login("admin")
                    .password(passwordEncoder.encode("smartmifin@2026"))
                    .status(true)
                    .firstAttempt(false)
                    .build());
        }

    }
}
