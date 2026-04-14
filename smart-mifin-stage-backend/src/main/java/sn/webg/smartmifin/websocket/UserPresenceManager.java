package sn.webg.smartmifin.websocket;

import org.springframework.stereotype.Component;
import sn.webg.smartmifin.entities.UserEntity;

import java.util.*;
import java.util.concurrent.ConcurrentHashMap;
import java.util.stream.Collectors;

@Component
public class UserPresenceManager {

    // Key = WebSocket sessionId, Value = UserPresenceInfo
    private final ConcurrentHashMap<String, UserPresenceInfo> onlineSessions = new ConcurrentHashMap<>();

    // Key = login, Value = count of active sessions (a user can have multiple tabs)
    private final ConcurrentHashMap<String, Integer> loginSessionCount = new ConcurrentHashMap<>();

    // Key = login, Value = first connection date (kept until all sessions close)
    private final ConcurrentHashMap<String, Date> loginConnectedAt = new ConcurrentHashMap<>();

    public void addUser(String sessionId, String login, String displayName, String typeUtilisateur) {
        UserPresenceInfo info = UserPresenceInfo.builder()
                .login(login)
                .displayName(displayName)
                .sessionId(sessionId)
                .online(true)
                .connectedAt(new Date())
                .typeUtilisateur(typeUtilisateur)
                .build();
        onlineSessions.put(sessionId, info);
        loginSessionCount.merge(login, 1, Integer::sum);
        loginConnectedAt.putIfAbsent(login, new Date());
    }

    public UserPresenceInfo removeUser(String sessionId) {
        UserPresenceInfo info = onlineSessions.remove(sessionId);
        if (info != null) {
            int remaining = loginSessionCount.merge(info.getLogin(), -1, Integer::sum);
            if (remaining <= 0) {
                loginSessionCount.remove(info.getLogin());
                loginConnectedAt.remove(info.getLogin());
            }
        }
        return info;
    }

    public Collection<UserPresenceInfo> getOnlineUsers() {
        // Return one entry per login (deduplicate multi-tab sessions)
        ConcurrentHashMap<String, UserPresenceInfo> deduplicated = new ConcurrentHashMap<>();
        onlineSessions.values().forEach(info -> deduplicated.put(info.getLogin(), info));
        return new ArrayList<>(deduplicated.values());
    }

    public boolean isOnline(String login) {
        return loginSessionCount.containsKey(login);
    }

    public Date getConnectedAt(String login) {
        return loginConnectedAt.get(login);
    }

    public int getOnlineCount() {
        return (int) onlineSessions.values().stream()
                .map(UserPresenceInfo::getLogin)
                .distinct()
                .count();
    }

    /**
     * Construit la liste de TOUS les utilisateurs passés en paramètre
     * avec leur statut de présence (en ligne / hors ligne).
     * Les utilisateurs en ligne sont triés en premier.
     *
     * @param users liste complète des UserEntity provenant de la base de données
     * @return liste triée : en ligne d'abord, hors ligne ensuite
     */
    public List<AgentPresenceDTO> buildPresenceForAll(List<UserEntity> users) {
        return users.stream()
                .filter(u -> u.getLogin() != null)
                .map(u -> {
                    String displayName = u.getLogin();
                    String email = null;
                    if (u.getAgent() != null) {
                        String nom = u.getAgent().getNom() != null ? u.getAgent().getNom() : "";
                        String prenom = u.getAgent().getPrenom() != null ? u.getAgent().getPrenom() : "";
                        displayName = (nom + " " + prenom).trim();
                        if (displayName.isEmpty()) displayName = u.getLogin();
                        email = u.getAgent().getEmail();
                    }
                    boolean online = isOnline(u.getLogin());
                    return AgentPresenceDTO.builder()
                            .login(u.getLogin())
                            .displayName(displayName)
                            .email(email)
                            .profileLibelle(u.getProfile() != null ? u.getProfile().getLibelle() : null)
                            .online(online)
                            .connectedAt(online ? getConnectedAt(u.getLogin()) : null)
                            .build();
                })
                // En ligne en premier, puis par nom
                .sorted(Comparator.comparing(AgentPresenceDTO::isOnline).reversed()
                        .thenComparing(AgentPresenceDTO::getDisplayName))
                .collect(Collectors.toList());
    }
}
