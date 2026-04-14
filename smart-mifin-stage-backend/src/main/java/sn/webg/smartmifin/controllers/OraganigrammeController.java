package sn.webg.smartmifin.controllers;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import sn.webg.smartmifin.models.OrganigrammeDTO;
import sn.webg.smartmifin.services.OrganigrammeService;

import java.util.List;

@RestController
@RequestMapping("/organigramme")
@Tag(name = "organigramme-controller", description = "organigramme controller")
@RequiredArgsConstructor
public class OraganigrammeController {
    private final OrganigrammeService organigrammeService;

    @Operation(summary = "Create organigramme", description = "this endpoint take input organigramme and save it")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "201", description = "Success"),
            @ApiResponse(responseCode = "400", description = "Request sent by organigramme was syntactically incorrect"),
            @ApiResponse(responseCode = "500", description = "Internal server error during request processing")})
    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public OrganigrammeDTO createOrganigramme(@RequestBody OrganigrammeDTO organigrammeDTO) {
        return organigrammeService.create(organigrammeDTO);
    }

    @Operation(summary = "Create childrens", description = "this endpoint take input organigramme and save it")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "201", description = "Success"),
            @ApiResponse(responseCode = "400", description = "Request sent by the organigramme was syntactically incorrect"),
            @ApiResponse(responseCode = "500", description = "Internal server error during request processing")})
    @PostMapping("/{organigrammeId}")
    @ResponseStatus(HttpStatus.CREATED)
    public OrganigrammeDTO createChildrens(@PathVariable Long organigrammeId, @RequestBody OrganigrammeDTO organigramme) {
        return organigrammeService.createChildrens(organigrammeId, organigramme);
    }


    @PutMapping("/{organigrammeId}")
    @ResponseStatus(HttpStatus.OK)
    public OrganigrammeDTO updateOrganigramme(@Parameter(name = "organigrammeId", description = "the organigramme id to updated") @PathVariable Long organigrammeId, @RequestBody OrganigrammeDTO organigrammeDTO) {
        return organigrammeService.update(organigrammeId, organigrammeDTO);
    }

    @PutMapping("/{organigrammeId}/archives")
    @ResponseStatus(HttpStatus.OK)
    public OrganigrammeDTO archiveTounite(@Parameter(name = "organigrammeId", description = "the Archive organigramme id to updated") @PathVariable Long organigrammeId, @RequestBody OrganigrammeDTO organigrammeDTO) {
        return organigrammeService.archiveToUnite(organigrammeId, organigrammeDTO);
    }


    @Operation(summary = "Read the organigramme", description = "This endpoint is used to read organigramme, it take input id organigramme")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Success"),
            @ApiResponse(responseCode = "400", description = "Request sent by the client was syntactically incorrect"),
            @ApiResponse(responseCode = "404", description = "Resource access does not exist"),
            @ApiResponse(responseCode = "500", description = "Internal server error during request processing")})
    @GetMapping("/{organigrammeId}")
    @ResponseStatus(HttpStatus.OK)
    public OrganigrammeDTO readOrganigramme(@Parameter(name = "organigrammeId", description = "the type organigramme id to read") @PathVariable Long organigrammeId) {
        return organigrammeService.read(organigrammeId);
    }

    @Operation(summary = "delete the organigramme", description = "Delete organigramme, it take input id organigramme")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "204", description = "No content"),
            @ApiResponse(responseCode = "400", description = "Request sent by the action was syntactically incorrect"),
            @ApiResponse(responseCode = "404", description = "Resource access does not exist"),
            @ApiResponse(responseCode = "500", description = "Internal server error during request processing")})
    @DeleteMapping("/{organigrammeId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteOrganigramme(@Parameter(name = "organigrammeId", description = "the organigramme id deleted") @PathVariable Long organigrammeId) {
        organigrammeService.delete(organigrammeId);
    }

    @Operation(summary = "Read all parents organigrammes", description = "It take input param of the page and return this list related")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Success"),
            @ApiResponse(responseCode = "500", description = "Internal server error during request processing")})
    @ResponseStatus(HttpStatus.OK)
    @GetMapping
    public List<OrganigrammeDTO> readParentsOnly() {
        return organigrammeService.readParentsOnly();
    }

    @Operation(summary = "Read all organigrammes", description = "It take input param of the page and return this list related")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Success"),
            @ApiResponse(responseCode = "500", description = "Internal server error during request processing")})
    @ResponseStatus(HttpStatus.OK)
    @GetMapping("/allListOfOrganigramme")
    public List<OrganigrammeDTO> readAllOrganigramme() {
        return organigrammeService.readAll();
    }
    @PutMapping("/{id}/unarchives")
    public ResponseEntity<OrganigrammeDTO> desarchiveUnite(@PathVariable Long id) {
        return ResponseEntity.ok(organigrammeService.desarchiveUniteAvecEnfants(id));
    }
}
