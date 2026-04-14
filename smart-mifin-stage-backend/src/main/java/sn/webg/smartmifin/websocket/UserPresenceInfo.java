package sn.webg.smartmifin.websocket;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Date;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class UserPresenceInfo {
    private String login;
    private String displayName;
    private String sessionId;
    private boolean online;
    private Date connectedAt;
    private String typeUtilisateur;
}
