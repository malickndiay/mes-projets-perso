package sn.webg.smartmifin.controllers;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import sn.webg.smartmifin.entities.enums.StatutMessage;
import sn.webg.smartmifin.models.MessageDTO;
import sn.webg.smartmifin.models.Response;
import sn.webg.smartmifin.services.MessageService;

import java.util.Map;

@RestController
@RequestMapping("/messages")
@Tag(name = "message-controller", description = "Gestion de la MESSAGERIE")
@RequiredArgsConstructor
public class MessageController {

    private final MessageService service;

    @Operation(summary = "Créer un message", description = "Enregistre un nouveau message depuis le portail")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "201", description = "Message créé avec succès"),
            @ApiResponse(responseCode = "400", description = "Données invalides")})
    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Response<Object> create(@RequestBody MessageDTO dto) {
        try {
            return Response.ok().setPayload(service.create(dto)).setMessage("Message créé avec succès");
        } catch (Exception ex) {
            return Response.badRequest().setMessage(ex.getMessage());
        }
    }

    @Operation(summary = "Lire un message", description = "Récupère un message par son ID (le marque comme lu)")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Succès"),
            @ApiResponse(responseCode = "404", description = "Message non trouvé")})
    @GetMapping("/{id}")
    @ResponseStatus(HttpStatus.OK)
    public Response<Object> read(
            @Parameter(name = "id", description = "ID du message") @PathVariable Long id) {
        try {
            return Response.ok().setPayload(service.read(id)).setMessage("Message trouvé");
        } catch (Exception ex) {
            return Response.badRequest().setMessage(ex.getMessage());
        }
    }

    @Operation(summary = "Lister les messages", description = "Récupère la liste paginée des messages avec filtres")
    @ApiResponses(value = {@ApiResponse(responseCode = "200", description = "Succès")})
    @GetMapping("/all")
    @ResponseStatus(HttpStatus.OK)
    public Response<Object> readAll(@RequestParam Map<String, String> searchParams, Pageable pageable) {
        try {
            var page = service.readAll(searchParams, pageable);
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

    @Operation(summary = "Mettre à jour le statut", description = "Change le statut d'un message (LU, ARCHIVE, etc.)")
    @ApiResponses(value = {@ApiResponse(responseCode = "200", description = "Statut mis à jour")})
    @PatchMapping("/{id}/statut")
    @ResponseStatus(HttpStatus.OK)
    public Response<Object> updateStatut(
            @PathVariable Long id,
            @RequestParam StatutMessage statut) {
        try {
            return Response.ok().setPayload(service.updateStatut(id, statut)).setMessage("Statut mis à jour");
        } catch (Exception ex) {
            return Response.badRequest().setMessage(ex.getMessage());
        }
    }

    @Operation(summary = "Répondre à un message", description = "Enregistre une réponse à un message")
    @ApiResponses(value = {@ApiResponse(responseCode = "200", description = "Réponse envoyée")})
    @PostMapping("/{id}/repondre")
    @ResponseStatus(HttpStatus.OK)
    public Response<Object> repondre(
            @PathVariable Long id,
            @RequestParam String reponse) {
        try {
            return Response.ok().setPayload(service.repondre(id, reponse)).setMessage("Réponse envoyée avec succès");
        } catch (Exception ex) {
            return Response.badRequest().setMessage(ex.getMessage());
        }
    }

    @Operation(summary = "Supprimer un message")
    @ApiResponses(value = {@ApiResponse(responseCode = "204", description = "Message supprimé")})
    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        service.delete(id);
    }

    @Operation(summary = "Compter les messages par statut")
    @GetMapping("/count")
    @ResponseStatus(HttpStatus.OK)
    public Response<Object> count(@RequestParam StatutMessage statut) {
        try {
            return Response.ok().setPayload(service.countByStatut(statut));
        } catch (Exception ex) {
            return Response.badRequest().setMessage(ex.getMessage());
        }
    }
}
