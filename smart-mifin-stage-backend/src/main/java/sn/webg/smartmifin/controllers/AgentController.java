package sn.webg.smartmifin.controllers;

import com.fasterxml.jackson.databind.ObjectMapper;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.core.io.InputStreamResource;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import sn.webg.smartmifin.exceptions.ResourceNotFoundException;
import sn.webg.smartmifin.models.AgentDTO;
import sn.webg.smartmifin.models.DownloadFile;
import sn.webg.smartmifin.models.Response;
import sn.webg.smartmifin.models.responses.AgentByUniteDTO;
import sn.webg.smartmifin.models.responses.AgentContactUpdateDTO;
import sn.webg.smartmifin.services.AgentService;

import java.util.Map;

@RestController
@RequestMapping("/agents")
@Tag(name = "agent-controller", description = "agent controller")
@RequiredArgsConstructor
public class AgentController {
    private final AgentService agentService;

    private final ObjectMapper objectMapper;

    private static final String HEADER_PREFIX = "attachment; filename=\"";
    private static final String HEADER_SUFFIX = "\"";
    private static final String MEDIA_TYPE = "application/octet-stream";


    @Operation(summary = "Create agent", description = "this endpoint take input agent and save it")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "201", description = "Success"),
            @ApiResponse(responseCode = "400", description = "Request sent by the agent was syntactically incorrect"),
            @ApiResponse(responseCode = "500", description = "Internal server error during request processing")})
    @PostMapping()
    @ResponseStatus(HttpStatus.CREATED)
    public Response<Object> createAgent(@RequestBody AgentDTO agent) {
        try {
            var dto = agentService.create(agent);
            return Response.ok().setPayload(dto).setMessage("Agent créé");
        } catch (Exception ex) {
            return Response.badRequest().setMessage(ex.getMessage());
        }

    }

    @Operation(summary = "Update agent", description = "this endpoint take input agent and update it")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "201", description = "Success"),
            @ApiResponse(responseCode = "400", description = "Request sent by the agent was syntactically incorrect"),
            @ApiResponse(responseCode = "500", description = "Internal server error during request processing")})
    @PutMapping("/{agentId}")
    @ResponseStatus(HttpStatus.OK)
    public Response<Object> updateAgent(@Parameter(name = "agentId", description = "the agent id updated") @PathVariable Long agentId,
                                        @RequestBody AgentDTO agent) {
        agent.setId(agentId);
        try {
            var dto = agentService.update(agent);
            return Response.ok().setPayload(dto).setMessage("Agent modifié");
        } catch (Exception ex) {
            return Response.badRequest().setMessage(ex.getMessage());
        }


    }

    @Operation(summary = "Read the agent", description = "This endpoint is used to read agent it take input id agent")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Success"),
            @ApiResponse(responseCode = "400", description = "Request sent by the client was syntactically incorrect"),
            @ApiResponse(responseCode = "404", description = "Resource access does not exist"),
            @ApiResponse(responseCode = "500", description = "Internal server error during request processing")})
    @GetMapping("/{agentId}")
    @ResponseStatus(HttpStatus.OK)
    public Response<Object> readAgent(@Parameter(name = "agentId", description = "the agent id to read") @PathVariable Long agentId) {
        try {
            var dto = agentService.read(agentId, null);
            return Response.ok().setPayload(dto).setMessage("Agent trouvé");
        } catch (Exception ex) {
            return Response.badRequest().setMessage(ex.getMessage());
        }
    }

//    @Operation(summary = "Read the agent by matricule", description = "This endpoint is used to read an agent by this matricule it take input id agent")
//    @ApiResponses(value = {
//            @ApiResponse(responseCode = "200", description = "Success"),
//            @ApiResponse(responseCode = "400", description = "Request sent by the client was syntactically incorrect"),
//            @ApiResponse(responseCode = "404", description = "Resource access does not exist"),
//            @ApiResponse(responseCode = "500", description = "Internal server error during request processing")})
//    @GetMapping("/matricule/{matricule}")
//    @ResponseStatus(HttpStatus.OK)
//    public Response<Object> readAgentByMatricule(@Parameter(name = "matricule", description = "the agent matricule to read") @PathVariable String matricule) {
//        try {
////            String modifiedMatricule = matricule.substring(0, matricule.length() - 1) + "/" + matricule.charAt(matricule.length() - 1);
//            var dto = agentService.readByMatricule(matricule, null);
//            return Response.ok().setPayload(dto).setMessage("Agent trouvé");
//        } catch (Exception ex) {
//            return Response.badRequest().setMessage(ex.getMessage());
//        }
//    }

    @Operation(summary = "delete the agent", description = "Delete agent, it take input id agent")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "204", description = "No content"),
            @ApiResponse(responseCode = "400", description = "Request sent by the shelf was syntactically incorrect"),
            @ApiResponse(responseCode = "404", description = "Resource access does not exist"),
            @ApiResponse(responseCode = "500", description = "Internal server error during request processing")})
    @DeleteMapping("/{agentId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteAgent(@Parameter(name = "agentId", description = "the agentId id deleted") @PathVariable Long agentId) {
        agentService.delete(agentId);
    }

    @Operation(summary = "Supprimer le photo de profil de l'agent", description = "Delete the pic of the agent, it take input id agent")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "204", description = "No content"),
            @ApiResponse(responseCode = "400", description = "Request sent by the shelf was syntactically incorrect"),
            @ApiResponse(responseCode = "404", description = "Resource access does not exist"),
            @ApiResponse(responseCode = "500", description = "Internal server error during request processing")})
    @DeleteMapping("/photo-profil/{agentId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deletePhotoProfil(@Parameter(name = "agentId", description = "the agentId id deleted") @PathVariable Long agentId) {
        agentService.deletePhotoProfil(agentId);
    }

    @Operation(summary = "Read all agent", description = "It take input param of the page and return this list related")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Success"),
            @ApiResponse(responseCode = "500", description = "Internal server error during request processing")})
    @ResponseStatus(HttpStatus.OK)
    @GetMapping
    public Response<Object> readAllAgent(@RequestParam Map<String, String> searchParams, Pageable pageable) {
        var page = agentService.readAll(searchParams, pageable, null);
        Response.PageMetadata metadata = Response.PageMetadata.builder()
                .number(page.getNumber())
                .totalElements(page.getTotalElements())
                .size(page.getSize())
                .totalPages(page.getTotalPages())
                .build();
        return Response
                .ok().setPayload(page.getContent())
                .setMetadata(metadata);
    }

    @Operation(summary = "Read all agent non douanier", description = "It take input param of the page and return this list related")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Success"),
            @ApiResponse(responseCode = "500", description = "Internal server error during request processing")})
    @ResponseStatus(HttpStatus.OK)
    @GetMapping("/non-douanier")
    public Response<Object> readAllAgentNonDouanier(@RequestParam Map<String, String> searchParams, Pageable pageable) {
        searchParams.put("typeAgent", "NON_DOUANIER");
        var page = agentService.readAll(searchParams, pageable, null);
        Response.PageMetadata metadata = Response.PageMetadata.builder()
                .number(page.getNumber())
                .totalElements(page.getTotalElements())
                .size(page.getSize())
                .totalPages(page.getTotalPages())
                .build();
        return Response
                .ok().setPayload(page.getContent())
                .setMetadata(metadata);
    }

    @Operation(
            summary = "Download file ageng",
            description = "this endpoint is used to read a  file and let the system import into the repository.")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "201", description = "Success"),
            @ApiResponse(responseCode = "400", description = "Request sent by the file was syntactically incorrect"),
            @ApiResponse(responseCode = "500", description = "Internal server error during request processing")})
    @GetMapping(value = "/{id}/_download", produces = {"application/json"})
    @ResponseStatus(HttpStatus.OK)
    public ResponseEntity<InputStreamResource> readFile(@Parameter(description = "Identifiant of document, must be unique", required = true) @PathVariable("id") Long id) {

        /* Getting downloadFile */
        DownloadFile downloadFile = agentService.readFile(id);

        /* Initializing headerValues */
        String headerValues = HEADER_PREFIX + downloadFile.getFileName() + HEADER_SUFFIX;

        /* RETURN download file */
        return ResponseEntity.ok().contentType(MediaType.parseMediaType(MEDIA_TYPE)).header(HttpHeaders.CONTENT_DISPOSITION, headerValues).body(new InputStreamResource(downloadFile.getInputStream()));
    }

//    @Operation(summary = "Import agent", description = "this endpoint take input excel file and import it on database")
//    @ApiResponses(value = {
//            @ApiResponse(responseCode = "201", description = "Success"),
//            @ApiResponse(responseCode = "400", description = "Request sent by the phase was syntactically incorrect"),
//            @ApiResponse(responseCode = "500", description = "Internal server error during request processing")})
//    @PostMapping(path = "/import", consumes = {MediaType.MULTIPART_FORM_DATA_VALUE})
//    @ResponseStatus(HttpStatus.CREATED)
//    public Response<Object> importAgent(
//            @RequestParam("file") MultipartFile file) {
//        try {
//            agentService.importAgent(file);
//            return Response.ok().setPayload("ok").setMessage("Importation avec succes");
//        } catch (Exception ex) {
//            return Response.badRequest().setMessage(ex.getMessage());
//        }
//
//    }

    @Operation(summary = "Add file to agent", description = "this endpoint take input file and save it to agent")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "201", description = "Success"),
            @ApiResponse(responseCode = "400", description = "Request sent by the agent was syntactically incorrect"),
            @ApiResponse(responseCode = "500", description = "Internal server error during request processing")})
    @PostMapping(path = "/addFile", consumes = {
            MediaType.APPLICATION_JSON_VALUE,
            MediaType.MULTIPART_FORM_DATA_VALUE})
    @ResponseStatus(HttpStatus.CREATED)
    public Response<Object> addFile(@RequestPart(name = "file", required = true) MultipartFile file
            , @RequestPart(name = "AgentId", required = true) String agentId) {
        try {
            var dto = agentService.addFile(Long.parseLong(agentId), file);
            return Response.ok().setPayload(dto).setMessage("fichier ajouter");
        } catch (Exception ex) {
            return Response.badRequest().setMessage(ex.getMessage());
        }
    }


    @Operation(summary = "Read the agent not in user", description = "This endpoint is used to read agent")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Success"),
            @ApiResponse(responseCode = "400", description = "Request sent by the client was syntactically incorrect"),
            @ApiResponse(responseCode = "404", description = "Resource access does not exist"),
            @ApiResponse(responseCode = "500", description = "Internal server error during request processing")})
    @GetMapping("/notInUser")
    @ResponseStatus(HttpStatus.OK)
    public Response<Object> readAgentNotInUser() {

        var results = agentService.getAgentNotInUsers(null);
        Response<Object> response = Response
                .ok().setPayload(results);
        return response;
    }

    @Operation(
            summary = "Download file document",
            description = "this endpoint is used to read an image.")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "201", description = "Success"),
            @ApiResponse(responseCode = "400", description = "Request sent by the file was syntactically incorrect"),
            @ApiResponse(responseCode = "500", description = "Internal server error during request processing")})
    @GetMapping(value = "/{id}/readimage", produces = {"application/json"})
    @ResponseStatus(HttpStatus.OK)
    public ResponseEntity<InputStreamResource> readImage(@Parameter(description = "Identifiant of agent , must be unique", required = true) @PathVariable("id") Long id) {

        /* Getting downloadFile */
        DownloadFile downloadFile = agentService.readImage(id);

        /* Initializing headerValues */
        String headerValues = HEADER_PREFIX + downloadFile.getFileName() + HEADER_SUFFIX;

        /* RETURN download file */
        return ResponseEntity.ok().contentType(MediaType.parseMediaType(MEDIA_TYPE)).header(HttpHeaders.CONTENT_DISPOSITION, headerValues).body(new InputStreamResource(downloadFile.getInputStream()));
    }

    @Operation(summary = "Ajouter photo profil agent", description = "Permet d'ajouter ou de mettre à jour la photo de profil d'un agent")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Photo de profil ajoutée avec succès"),
            @ApiResponse(responseCode = "400", description = "Requête incorrecte ou fichier manquant"),
            @ApiResponse(responseCode = "404", description = "Agent non trouvé"),
            @ApiResponse(responseCode = "500", description = "Erreur interne du serveur lors du traitement de la requête")
    })
    @ResponseStatus(HttpStatus.OK)
    @PostMapping("/{id}/photo")
    public Response<Object> uploadProfilePhoto(@PathVariable Long id, @RequestParam("file") MultipartFile file) {

        // Vérification si le fichier n'est pas vide
        if (file.isEmpty()) {
            return Response.badRequest().setMessage("Le fichier est vide.");
        }

        try {
            // Appeler le service pour ajouter ou mettre à jour la photo de profil
            AgentDTO updatedAgent = agentService.updateProfilePhoto(id, file);
            return Response.ok().setPayload(updatedAgent).setMessage("Photo de profil téléchargée avec succès.");
        } catch (ResourceNotFoundException e) {
            // Gérer le cas où l'agent n'a pas été trouvé
            return Response.notFound().setMessage("Agent introuvable avec l'id: " + id);
        } catch (Exception e) {
            // Gérer toute autre exception non prévue
            return Response.badRequest().setMessage("Erreur interne lors du téléchargement de la photo.");
        }
    }

    @Operation(summary = "Read agent by unites", description = "It take input param of the page and return this list related")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Success"),
            @ApiResponse(responseCode = "500", description = "Internal server error during request processing")})
    @ResponseStatus(HttpStatus.OK)
    @GetMapping("/agent-by-unites")
    public Page<AgentByUniteDTO> getAgentsByUnite(@RequestParam Map<String, String> searchParams, Pageable pageable) {
        return agentService.readAgentByUnite(searchParams, pageable);
    }

    @Operation(summary = "Update agent contact information", description = "This endpoint updates only the telephone, email, and address of an agent")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Success"),
            @ApiResponse(responseCode = "400", description = "Request sent by the client was syntactically incorrect"),
            @ApiResponse(responseCode = "404", description = "Resource access does not exist"),
            @ApiResponse(responseCode = "500", description = "Internal server error during request processing")
    })
    @PatchMapping("/{agentId}/contact")
    @ResponseStatus(HttpStatus.OK)
    public Response<Object> updateAgentContact(
            @Parameter(name = "agentId", description = "The agent id to update") @PathVariable Long agentId,
            @RequestBody AgentContactUpdateDTO contactUpdateDTO) {
        try {
            var updatedAgent = agentService.updateAgentContact(
                    agentId,
                    contactUpdateDTO.getTelephone(),
                    contactUpdateDTO.getEmail(),
                    contactUpdateDTO.getAdresse()
            );
            return Response.ok()
                    .setPayload(updatedAgent)
                    .setMessage("Informations de contact de l'agent mises à jour avec succès");
        } catch (ResourceNotFoundException ex) {
            return Response.notFound()
                    .setMessage("Agent non trouvé avec l'id: " + agentId);
        } catch (Exception ex) {
            return Response.badRequest()
                    .setMessage("Erreur lors de la mise à jour des informations de contact: " + ex.getMessage());
        }
    }

    @Operation(summary = "consultation Bouton", description = "This endpoint is used to read button agent it take input id agent")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Success"),
            @ApiResponse(responseCode = "400", description = "Request sent by the client was syntactically incorrect"),
            @ApiResponse(responseCode = "404", description = "Resource access does not exist"),
            @ApiResponse(responseCode = "500", description = "Internal server error during request processing")})
    @GetMapping("/viewButton/{agentId}")
    public Response<Object> getButtonPermission(@Parameter(name = "agentId", description = "the agent id to read") @PathVariable Long agentId) {
        try {
            var dto = agentService.viewBoutonPermission(agentId);
            return Response.ok().setPayload(dto).setMessage("Bouton visible pour l'agent " + agentId);
        } catch (Exception ex) {
            return Response.badRequest().setMessage(ex.getMessage());
        }
    }

}
