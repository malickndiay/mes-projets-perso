package sn.webg.smartmifin.controllers;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import sn.webg.smartmifin.models.Response;
import sn.webg.smartmifin.repositories.UserRepository;
import sn.webg.smartmifin.websocket.UserPresenceManager;

@RestController
@RequestMapping("/presence")
@Tag(name = "presence-controller", description = "Présence des utilisateurs connectés")
@RequiredArgsConstructor
public class PresenceController {

    private final UserPresenceManager presenceManager;
    private final UserRepository userRepository;

    @Operation(summary = "Obtenir TOUS les utilisateurs avec leur statut de présence (en ligne / hors ligne)")
    @GetMapping("/all")
    @ResponseStatus(HttpStatus.OK)
    public Response<Object> getAllUsersWithPresence() {
        try {
            return Response.ok()
                    .setPayload(presenceManager.buildPresenceForAll(userRepository.findAll()))
                    .setMessage("Total: " + userRepository.count()
                            + " utilisateurs, " + presenceManager.getOnlineCount() + " en ligne");
        } catch (Exception ex) {
            return Response.badRequest().setMessage(ex.getMessage());
        }
    }

    @Operation(summary = "Obtenir uniquement les utilisateurs actuellement en ligne (WebSocket)")
    @GetMapping("/online")
    @ResponseStatus(HttpStatus.OK)
    public Response<Object> getOnlineUsers() {
        try {
            return Response.ok()
                    .setPayload(presenceManager.getOnlineUsers())
                    .setMessage("Utilisateurs en ligne: " + presenceManager.getOnlineCount());
        } catch (Exception ex) {
            return Response.badRequest().setMessage(ex.getMessage());
        }
    }

    @Operation(summary = "Nombre d'utilisateurs en ligne")
    @GetMapping("/count")
    @ResponseStatus(HttpStatus.OK)
    public Response<Object> getOnlineCount() {
        try {
            return Response.ok().setPayload(presenceManager.getOnlineCount());
        } catch (Exception ex) {
            return Response.badRequest().setMessage(ex.getMessage());
        }
    }
}
