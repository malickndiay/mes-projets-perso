package sn.webg.smartmifin.services.scheduled;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;
import sn.webg.smartmifin.entities.ProfileEntity;
import sn.webg.smartmifin.entities.QUserEntity;
import sn.webg.smartmifin.entities.TemplateEntity;
import sn.webg.smartmifin.entities.UserEntity;
import sn.webg.smartmifin.repositories.AgentRepository;
import sn.webg.smartmifin.repositories.AlerteRepository;
import sn.webg.smartmifin.repositories.TemplateRepository;
import sn.webg.smartmifin.repositories.UserRepository;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;
import java.util.stream.StreamSupport;

@Slf4j
@RequiredArgsConstructor
@Component
public class ScheduledTask {

    private final AgentRepository agentRepository;
    private final TemplateRepository templateRepository;
    private final UserRepository userRepository;
    private final AlerteRepository alerteRepository;

    // ─── Utilitaires ──────────────────────────────────────────────────────

    /**
     * Détermine la liste des utilisateurs à notifier en fonction de la configuration du template.
     * <p>
     * Règle de priorité :
     * <ol>
     *   <li>Utilisateurs spécifiques définis dans le template</li>
     *   <li>Tous les utilisateurs des profils définis dans le template</li>
     *   <li>Personne (liste vide) si aucune configuration</li>
     * </ol>
     *
     * @param template L'entité template à analyser.
     * @return Une liste (non nulle) d'UserEntity à notifier.
     */
    public List<UserEntity> getUsersToNotify(TemplateEntity template) {
        // Priorité 1 : utilisateurs spécifiques
        Set<UserEntity> specificUsers = template.getUsers();
        if (specificUsers != null && !specificUsers.isEmpty()) {
            return new ArrayList<>(specificUsers);
        }

        // Priorité 2 : profils configurés dans le template
        Set<ProfileEntity> profiles = template.getProfiles();
        if (profiles != null && !profiles.isEmpty()) {
            Iterable<UserEntity> usersIterable =
                    userRepository.findAll(QUserEntity.userEntity.profile.in(profiles));
            return StreamSupport.stream(usersIterable.spliterator(), false)
                    .collect(Collectors.toList());
        }

        // Priorité 3 : personne
        return Collections.emptyList();
    }
}
