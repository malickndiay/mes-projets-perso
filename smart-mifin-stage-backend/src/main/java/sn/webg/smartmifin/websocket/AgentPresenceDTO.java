package sn.webg.smartmifin.websocket;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.io.Serializable;
import java.util.Date;

/**
 * DTO utilisé pour exposer la liste de TOUS les utilisateurs du backoffice
 * avec leur statut de présence (en ligne / hors ligne) en temps réel.
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AgentPresenceDTO implements Serializable {

    /** Login (identifiant unique) de l'utilisateur */
    private String login;

    /** Nom complet (nom + prénom de l'agent lié) */
    private String displayName;

    /** Email de l'agent lié */
    private String email;

    /** Type d'utilisateur (ex : ADMIN, AGENT, etc.) */
    private String typeUtilisateur;

    /** Libellé du profil (ex : "Administrateur", "Agent", etc.) */
    private String profileLibelle;

    /** true si l'utilisateur est actuellement connecté via WebSocket */
    private boolean online;

    /** Date/heure de connexion WS (null si hors ligne) */
    private Date connectedAt;
}
