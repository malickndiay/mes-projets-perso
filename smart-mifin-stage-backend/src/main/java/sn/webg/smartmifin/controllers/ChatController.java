package sn.webg.smartmifin.controllers;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import sn.webg.smartmifin.entities.enums.StatutChatSession;
import sn.webg.smartmifin.models.ChatMessageDTO;
import sn.webg.smartmifin.models.ChatSessionDTO;
import sn.webg.smartmifin.models.Response;
import sn.webg.smartmifin.services.ChatService;

import java.security.Principal;
import java.util.Map;

@RestController
@RequestMapping("/chat")
@Tag(name = "chat-controller", description = "Gestion du CHAT")
@RequiredArgsConstructor
public class ChatController {

    private final ChatService service;

    @Operation(summary = "Créer une session de chat")
    @ApiResponses(value = {@ApiResponse(responseCode = "201", description = "Session créée")})
    @PostMapping("/sessions")
    @ResponseStatus(HttpStatus.CREATED)
    public Response<Object> createSession(@RequestBody ChatSessionDTO dto) {
        try {
            return Response.ok().setPayload(service.createSession(dto)).setMessage("Session de chat créée");
        } catch (Exception ex) {
            return Response.badRequest().setMessage(ex.getMessage());
        }
    }

    @Operation(summary = "Récupérer une session par ID")
    @GetMapping("/sessions/{id}")
    @ResponseStatus(HttpStatus.OK)
    public Response<Object> getSession(@PathVariable Long id) {
        try {
            return Response.ok().setPayload(service.getSession(id));
        } catch (Exception ex) {
            return Response.badRequest().setMessage(ex.getMessage());
        }
    }

    @Operation(summary = "Lister toutes les sessions de chat")
    @GetMapping("/sessions/all")
    @ResponseStatus(HttpStatus.OK)
    public Response<Object> getAllSessions(@RequestParam Map<String, String> searchParams, Pageable pageable) {
        try {
            var page = service.getAllSessions(searchParams, pageable);
            Response.PageMetadata metadata = Response.PageMetadata.builder()
                    .number(page.getNumber())
                    .totalElements(page.getTotalElements())
                    .size(page.getSize())
                    .totalPages(page.getTotalPages())
                    .build();
            return Response.ok().setPayload(page.getContent()).setMetadata(metadata);
        } catch (Exception ex) {
            return Response.badRequest().setMessage(ex.getMessage());
        }
    }

    @Operation(summary = "Mettre à jour le statut d'une session")
    @PatchMapping("/sessions/{id}/statut")
    @ResponseStatus(HttpStatus.OK)
    public Response<Object> updateStatut(@PathVariable Long id, @RequestParam StatutChatSession statut) {
        try {
            return Response.ok().setPayload(service.updateStatutSession(id, statut)).setMessage("Statut mis à jour");
        } catch (Exception ex) {
            return Response.badRequest().setMessage(ex.getMessage());
        }
    }

    @Operation(summary = "Envoyer un message dans une session")
    @PostMapping("/sessions/{sessionId}/messages")
    @ResponseStatus(HttpStatus.CREATED)
    public Response<Object> sendMessage(@PathVariable Long sessionId, @RequestBody ChatMessageDTO dto) {
        try {
            return Response.ok().setPayload(service.sendMessage(sessionId, dto)).setMessage("Message envoyé");
        } catch (Exception ex) {
            return Response.badRequest().setMessage(ex.getMessage());
        }
    }

    @Operation(summary = "Récupérer les messages d'une session")
    @GetMapping("/sessions/{sessionId}/messages")
    @ResponseStatus(HttpStatus.OK)
    public Response<Object> getMessages(@PathVariable Long sessionId) {
        try {
            return Response.ok().setPayload(service.getMessages(sessionId));
        } catch (Exception ex) {
            return Response.badRequest().setMessage(ex.getMessage());
        }
    }

    @Operation(summary = "Marquer les messages d'une session comme lus (uniquement ceux des autres)")
    @PatchMapping("/sessions/{sessionId}/messages/lu")
    @ResponseStatus(HttpStatus.OK)
    public Response<Object> markAsRead(@PathVariable Long sessionId, Principal principal) {
        try {
            String callerLogin = (principal != null) ? principal.getName() : "unknown";
            service.markMessagesAsRead(sessionId, callerLogin);
            return Response.ok().setMessage("Messages marqués comme lus");
        } catch (Exception ex) {
            return Response.badRequest().setMessage(ex.getMessage());
        }
    }

    @Operation(summary = "Supprimer une session")
    @DeleteMapping("/sessions/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteSession(@PathVariable Long id) {
        service.deleteSession(id);
    }

    @Operation(summary = "Compter les sessions par statut")
    @GetMapping("/sessions/count")
    @ResponseStatus(HttpStatus.OK)
    public Response<Object> count(@RequestParam StatutChatSession statut) {
        try {
            return Response.ok().setPayload(service.countSessionsByStatut(statut));
        } catch (Exception ex) {
            return Response.badRequest().setMessage(ex.getMessage());
        }
    }

    @Operation(summary = "Nombre total de messages non lus pour l'utilisateur connecté")
    @GetMapping("/sessions/unread-total")
    @ResponseStatus(HttpStatus.OK)
    public Response<Object> getUnreadTotal(Principal principal) {
        try {
            String login = (principal != null) ? principal.getName() : "unknown";
            return Response.ok().setPayload(service.countUnreadForCurrentUser(login));
        } catch (Exception ex) {
            return Response.badRequest().setMessage(ex.getMessage());
        }
    }
}
