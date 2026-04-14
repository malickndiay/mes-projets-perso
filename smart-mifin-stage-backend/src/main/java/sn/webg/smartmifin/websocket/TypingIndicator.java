package sn.webg.smartmifin.websocket;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class TypingIndicator {
    private String login;
    private boolean typing;
    private String expediteur; // "AGENT" or "UTILISATEUR"
}
