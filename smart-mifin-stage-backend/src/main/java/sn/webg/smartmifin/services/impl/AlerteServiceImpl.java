package sn.webg.smartmifin.services.impl;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import sn.webg.smartmifin.annotations.Journal;
import sn.webg.smartmifin.entities.AlerteEntity;
import sn.webg.smartmifin.entities.UserEntity;
import sn.webg.smartmifin.entities.enums.Priority;
import sn.webg.smartmifin.entities.enums.TypeAlerte;
import sn.webg.smartmifin.exceptions.ResourceNotFoundException;
import sn.webg.smartmifin.mappers.AlerteMapper;
import sn.webg.smartmifin.models.AlerteDTO;
import sn.webg.smartmifin.repositories.AlerteRepository;
import sn.webg.smartmifin.repositories.TemplateRepository;
import sn.webg.smartmifin.repositories.UserRepository;
import sn.webg.smartmifin.security.SecurityUtils;
import sn.webg.smartmifin.services.AlerteService;
import sn.webg.smartmifin.services.scheduled.ScheduledTask;
import sn.webg.smartmifin.tools.ActionType;

import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.Locale;


@Service
@Transactional
@RequiredArgsConstructor
@Slf4j
public class AlerteServiceImpl implements AlerteService {

    private final AlerteRepository alerteRepository;
    private final AlerteMapper alerteMapper;
    private final TemplateRepository templateRepository;
    private final UserRepository userRepository;
    private final ScheduledTask scheduledTask;

    // ─── Lecture ──────────────────────────────────────────────────────────

    @Override
    @Journal(actionType = ActionType.READ_ALERTE)
    public Page<AlerteDTO> readAll(Pageable pageable, String message, Date date, String critere,
                                   Date endDate, Boolean read, Priority priority, String username) {
        String login = "";
        if (SecurityUtils.getCurrentUserLogin().isPresent()) {
            login = SecurityUtils.getCurrentUserLogin()
                    .orElseThrow(() -> new ResourceNotFoundException("Login incorrect"));
        }

        var pageableshort = PageRequest.of(
                pageable.getPageNumber(), pageable.getPageSize(), Sort.by("date").descending());

        var alertes = alerteRepository
                .readAllByFilters(pageableshort, message, date, critere, endDate, read, priority, login)
                .map(alerteMapper::asDto);

        log.trace("list alert get ok {}", alertes);
        return alertes;
    }

    @Override
    public void setAlertToRead(Long alertId) {
        var alert = alerteRepository.findById(alertId)
                .orElseThrow(() -> new ResourceNotFoundException("Alerte introuvable"));
        alert.setRead(true);
        alerteRepository.save(alert);
    }

    // ─── Génération d'alertes ─────────────────────────────────────────────

    /**
     * {@inheritDoc}
     */
    @Override
    public void genererAlerte(TypeAlerte typeAlerte, String libelle, List<UserEntity> users) {
        if (users == null || users.isEmpty()) {
            log.info("[ALERTE] Aucun destinataire pour le type {}. Aucune alerte générée.", typeAlerte);
            return;
        }

        String messageTemplate;
        Priority priority;
        List<UserEntity> destinataires = new ArrayList<>(users);

        // 1. Rechercher un template configuré pour ce type d'alerte
        var templateOpt = templateRepository.findByTypeAlerte(typeAlerte);

        if (templateOpt.isPresent()) {
            var template = templateOpt.get();
            messageTemplate = template.getMessage();
            priority        = template.getPriority();

            // Les destinataires du template (profils / utilisateurs spécifiques) ont la priorité
            List<UserEntity> templateUsers = scheduledTask.getUsersToNotify(template);
            if (!templateUsers.isEmpty()) {
                destinataires = templateUsers;
            }
            log.debug("[ALERTE] Template '{}' utilisé pour le type {}.", template.getLibelle(), typeAlerte);

        } else {
            // 2. Aucun template → message et priorité par défaut
            messageTemplate = getDefaultMessage(typeAlerte);
            priority        = getDefaultPriority(typeAlerte);
            log.warn("[ALERTE] Aucun template configuré pour {}. Message par défaut appliqué.", typeAlerte);
        }

        // 3. Substitution des tags dans le message
        String now = new SimpleDateFormat("dd/MM/yyyy à HH:mm", Locale.FRENCH).format(new Date());
        String finalMessage = messageTemplate
                .replace("LIBELLE",    libelle != null ? libelle : "")
                .replace("DATE_DEBUT", now)
                .replace("DATE_FIN",   now)
                .replace("AGENT",      "")
                .replace("USER",       "");

        // 4. Création et sauvegarde en lot
        List<AlerteEntity> alertes = new ArrayList<>();
        Date dateAlerte = new Date();
        for (UserEntity user : destinataires) {
            alertes.add(AlerteEntity.builder()
                    .message(finalMessage)
                    .date(dateAlerte)
                    .read(false)
                    .priority(priority)
                    .user(user)
                    .build());
        }
        alerteRepository.saveAll(alertes);
        log.info("[ALERTE] {} alerte(s) générée(s) — type: {}, contenu: '{}'.",
                alertes.size(), typeAlerte, libelle);
    }

    // ─── Messages par défaut (utilisés quand aucun template n'est configuré) ─

    private String getDefaultMessage(TypeAlerte typeAlerte) {
        switch (typeAlerte) {

            // Messagerie
            case NOUVEAU_MESSAGE_CONTACT:
                return "Nouveau message de contact reçu de LIBELLE le DATE_DEBUT. En attente de réponse.";

            default:
                return "Nouvelle notification : LIBELLE (DATE_DEBUT).";
        }
    }

    private Priority getDefaultPriority(TypeAlerte typeAlerte) {
        switch (typeAlerte) {
            case NOUVEAU_MESSAGE_CONTACT:
                return Priority.HAUTE;

            default:
                return Priority.BASSE;
        }
    }
}
