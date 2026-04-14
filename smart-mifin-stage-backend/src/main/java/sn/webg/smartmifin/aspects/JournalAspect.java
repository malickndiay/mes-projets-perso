package sn.webg.smartmifin.aspects;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import lombok.extern.slf4j.Slf4j;
import org.apache.commons.lang3.ClassUtils;
import org.apache.commons.lang3.reflect.FieldUtils;
import org.aspectj.lang.ProceedingJoinPoint;
import org.aspectj.lang.annotation.Around;
import org.aspectj.lang.annotation.Aspect;
import org.aspectj.lang.reflect.MethodSignature;
import org.springframework.stereotype.Component;
import sn.webg.smartmifin.annotations.FilterAgent;
import sn.webg.smartmifin.annotations.FilterData;
import sn.webg.smartmifin.annotations.Journal;
import sn.webg.smartmifin.annotations.JournalAttribute;
import sn.webg.smartmifin.entities.JournalEntity;
import sn.webg.smartmifin.entities.enums.Portee;
import sn.webg.smartmifin.exceptions.UnhandledTraceableFieldException;
import sn.webg.smartmifin.models.UserDTO;
import sn.webg.smartmifin.repositories.*;
import sn.webg.smartmifin.security.SecurityUtils;
import sn.webg.smartmifin.utils.HttpRequestResponseUtils;

import java.lang.reflect.Field;
import java.lang.reflect.Parameter;
import java.text.DateFormat;
import java.text.MessageFormat;
import java.text.SimpleDateFormat;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.*;

@Aspect
@Component
@FieldDefaults(level = AccessLevel.PRIVATE)
@RequiredArgsConstructor
@Slf4j
public class JournalAspect {
    final JournalRepository journalRepository;
    final UserRepository userRepository;
    final ObjectMapper objectMapper;
    final OrganigrammeRepository organigrammeRepository;
    final AgentRepository agentRepository;
    final ConfigFonctionToUniteRepository configFonctionToUniteRepository;

    @Around("@annotation(journal)")
    public Object traceJournal(ProceedingJoinPoint p, Journal journal) throws Throwable {
        Object object = p.proceed();
        if (Objects.isNull(object) || (object instanceof Optional && ((Optional<?>) object).isEmpty())) {
            saveJournal(journal.actionType(), "{}", null);
            log.info("traceJournal null or optional empty - actionType: {}", journal.actionType());
        } else {
            final List<Object> objects;

            /* Checking if object is a list */
            if (object instanceof ArrayList) {
                objects = (List<Object>) object;
            } else if (object instanceof Optional && ((Optional<?>) object).isPresent()) {
                objects = Collections.singletonList(((Optional<?>) object).get());
            } else {
                objects = Collections.singletonList(object);
            }
            for (Object o : objects) {
                traceJournalForObject(journal.actionType(), o, false);
            }
        }
        return object;
    }

    @Around("@annotation(filterData)")
    public Object filterData(ProceedingJoinPoint p, FilterData filterData) throws Throwable {
        MethodSignature signature = (MethodSignature) p.getSignature();
        Parameter[] parameters = signature.getMethod().getParameters();
        Object[] args = p.getArgs();
        var user = SecurityUtils.getCurrentUserLogin()
                .flatMap(userRepository::findByLogin)
                .orElseThrow(() -> new RuntimeException(""));
        List<Long> agentIds = new ArrayList<>();
        List<Long> uniteIds = new ArrayList<>();
        if (Objects.nonNull(user.getAgent())
                && (Objects.nonNull(user.getAgent().getUnite()) || Objects.nonNull(user.getAgent().getFonction()))) {
            var agent = user.getAgent();

            if (Objects.nonNull(user.getProfile())
                    && Portee.MES_DONNEES_UNIQUEMENT.equals(user.getProfile().getPortee())) {

                agentIds.add(agent.getId());

            } else if (Objects.nonNull(user.getProfile())
                    && Portee.MES_DONNEES_DONNEES_SUBORDONEES_DIRECT.equals(user.getProfile().getPortee())) {

                agentIds.add(agent.getId());
                uniteIds.add(agent.getUnite().getId());
                var position = configFonctionToUniteRepository.findPosition(agent.getFonction().getId(),
                        agent.getUnite().getId());
                var fonctionIds = configFonctionToUniteRepository.findSubFonctions(position, agent.getUnite().getId());
                var subordonneeDirectAgentIds = agentRepository.findAutorizedAgentIdsToSubordonneesDirect(uniteIds,
                        fonctionIds);
                agentIds.addAll(subordonneeDirectAgentIds);

            } else if (Objects.nonNull(user.getProfile())
                    && Portee.MES_DONNEES_DONNEES_AGENTS_MON_UNITE.equals(user.getProfile().getPortee())) {

                agentIds.add(agent.getId());
                uniteIds.add(agent.getUnite().getId());
                agentIds.addAll(agentRepository.findAutorizedAgentIdsToSubordonneesIndirect(uniteIds));

            } else if (Objects.nonNull(user.getProfile())
                    && Portee.MES_DONNEES_DONNEES_SUBORDONEES.equals(user.getProfile().getPortee())) {

                agentIds.add(agent.getId());
                uniteIds.add(agent.getUnite().getId());
                var position = configFonctionToUniteRepository.findPosition(agent.getFonction().getId(),
                        agent.getUnite().getId());
                var fonctionIds = configFonctionToUniteRepository.findSubFonctions(position, agent.getUnite().getId());
                agentIds.addAll(agentRepository.findAutorizedAgentIdsToSubordonneesDirect(uniteIds, fonctionIds));
                var subs = organigrammeRepository.findUniteIds(agent.getUnite().getId());
                var subUniteIds = subs;
                var niveau = agent.getUnite().getNiveau() + 1;
                var last = organigrammeRepository.findMaxNiveau();
                while (niveau <= last) {
                    subs = organigrammeRepository.findUniteRatacheesIds(subs);
                    subUniteIds.addAll(subs);
                    niveau++;
                }
                var subordonneesIndirctAgentIds = agentRepository
                        .findAutorizedAgentIdsToSubordonneesIndirect(subUniteIds);
                agentIds.addAll(subordonneesIndirctAgentIds);
                // on rajoute les agents qui sont dans son uinité
                agentIds.addAll(agentRepository.findAutorizedAgentIdsToSubordonneesIndirect(uniteIds));
            }
        } else {
            if (Objects.nonNull(user.getProfile()) && Objects.nonNull(user.getProfile().getPortee())
                    && !Portee.TOUT.equals(user.getProfile().getPortee())) {
                agentIds.add(user.getAgent().getId());
            }

        }

        for (int i = 0; i < parameters.length; i++) {
            if (parameters[i].isAnnotationPresent(FilterAgent.class)) {
                args[i] = agentIds;
            }
        }

        return p.proceed(args);
    }

    private String asString(Object object) {

        if (Objects.isNull(object)) {
            return null;
        }

        if (object.getClass().equals(String.class) || ClassUtils.isPrimitiveOrWrapper(object.getClass())
                || object.getClass().isEnum()) {
            return object.toString();
        }

        if (object.getClass().equals(Date.class)) {
            DateFormat dateFormat = new SimpleDateFormat("yyyy-MM-dd'T'HH:mm:ss");
            return dateFormat.format(object);
        }

        if (object.getClass().equals(LocalDate.class)) {
            return ((LocalDate) object).format(DateTimeFormatter.ofPattern("yyyy-MM-dd"));
        }

        if (object.getClass().equals(LocalDateTime.class)) {
            return ((LocalDateTime) object).format(DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm:ss"));
        }

        throw new UnhandledTraceableFieldException(
                MessageFormat.format("The type {0} is not handled !", object.getClass().getName()));
    }

    private void saveJournal(String actionType, String data, UserDTO user) {
        var journal = JournalEntity
                .builder()
                .ipAddress(HttpRequestResponseUtils.getClientIpAddress())
                .actionType(actionType.contains(":") ? actionType.split(":")[0] : actionType)
                .path(actionType.contains(":") && actionType.split(":").length > 1 ? actionType.split(":")[1] : "")
                .queryString(HttpRequestResponseUtils.getPageQueryString())
                .page(HttpRequestResponseUtils.getRequestUri())
                .url(HttpRequestResponseUtils.getRequestUrl())
                .userAgent(HttpRequestResponseUtils.getUserAgent())
                .method(HttpRequestResponseUtils.getRequestMethod())
                .refererPage(HttpRequestResponseUtils.getRefererPage())
                .data(data)
                .user(SecurityUtils.getCurrentUserLogin().orElse("anonymous"))
                .build();
        if (Objects.isNull(user)) {
            SecurityUtils.getCurrentUserLogin()
                    .flatMap(userRepository::findByLogin)
                    .ifPresent(userEntity -> {
                        journal.setLogin(userEntity.getLogin());
                        if (Objects.nonNull(userEntity.getAgent())) {
                            String fullname = (userEntity.getAgent().getPrenom() != null
                                    ? userEntity.getAgent().getPrenom()
                                    : "") + " "
                                    + (userEntity.getAgent().getNom() != null ? userEntity.getAgent().getNom() : "");
                            journal.setUser(fullname.trim());
                        }

                    });
        } else {
            journal.setUser(user.getLogin());
            if (Objects.nonNull(user.getAgent())) {
                String fullname = (user.getAgent().getPrenom() != null ? user.getAgent().getPrenom() : "") + " "
                        + (user.getAgent().getNom() != null ? user.getAgent().getNom() : "");
                journal.setUser(fullname.trim());
            }
        }

        journalRepository.save(journal);
    }

    private void traceJournalForObject(String actionType, Object object, boolean isLogout)
            throws IllegalAccessException, JsonProcessingException {

        log.debug("traceEvent start - actionType: {} - object: {}", actionType, object);

        /* Initializing data map */
        TreeMap<String, String> data = new TreeMap<>();

        /* Iterate over object attributes */
        for (Field field : FieldUtils.getFieldsListWithAnnotation(object.getClass(), JournalAttribute.class)) {

            /* Getting fieldObject */
            Object fieldObject = FieldUtils.readField(object, field.getName(), true);

            /* If object class is not a complex type */
            if (field.getType().equals(String.class) ||
                    ClassUtils.isPrimitiveOrWrapper(field.getType()) ||
                    field.getType().isEnum() ||
                    field.getType().equals(Date.class) ||
                    field.getType().equals(LocalDateTime.class) ||
                    field.getType().equals(LocalDate.class)) {
                data.put(field.getName(), asString(fieldObject));
            } else {
                if (Objects.nonNull(fieldObject)) {
                    for (Field subField : FieldUtils.getFieldsListWithAnnotation(field.getType(), JournalAttribute.class)) {

                        /* Setting subField Name */
                        String subFieldName = field.getName() + "|" + subField.getName();

                        /* Adding subField to data map */
                        data.put(subFieldName, asString(FieldUtils.readField(fieldObject, subField.getName(), true)));

                    }
                }
            }
        }

        saveJournal(actionType, objectMapper.writeValueAsString(data), isLogout ? (UserDTO) object : null);

        log.info("traceEvent end ok - actionType: {} - data: {} - ip: {}", actionType, data,
                HttpRequestResponseUtils.getUserAgent());
    }
}
