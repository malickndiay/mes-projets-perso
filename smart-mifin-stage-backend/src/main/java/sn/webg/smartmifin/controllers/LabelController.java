package sn.webg.smartmifin.controllers;

import com.fasterxml.jackson.databind.ObjectMapper;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.core.io.InputStreamResource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import sn.webg.smartmifin.entities.enums.ReferentielType;
import sn.webg.smartmifin.models.DownloadFile;
import sn.webg.smartmifin.models.LabelDTO;
import sn.webg.smartmifin.services.LabelService;

import java.util.List;

@RestController
@RequestMapping("/labels")
@Tag(name = "label-controller", description = "label controller")
@RequiredArgsConstructor
public class LabelController {
    private final LabelService labelService;
    private final ObjectMapper objectMapper;

    @Operation(summary = "Create label", description = "this endpoint take input label and save it")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "201", description = "Success"),
            @ApiResponse(responseCode = "400", description = "Request sent by the label was syntactically incorrect"),
            @ApiResponse(responseCode = "500", description = "Internal server error during request processing")})
    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public LabelDTO createLabel(@RequestBody LabelDTO label) {
        return labelService.create(label);
    }

    @PutMapping("/{labelId}")
    @ResponseStatus(HttpStatus.OK)
    public LabelDTO updateLabel(@Parameter(name = "labelId", description = "the label id to updated") @PathVariable Long labelId, @RequestBody LabelDTO label) {
        label.setId(labelId);
        return labelService.update(label);
    }

    @Operation(summary = "Read the label", description = "This endpoint is used to read label, it take input id label")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Success"),
            @ApiResponse(responseCode = "400", description = "Request sent by the client was syntactically incorrect"),
            @ApiResponse(responseCode = "404", description = "Resource access does not exist"),
            @ApiResponse(responseCode = "500", description = "Internal server error during request processing")})
    @GetMapping("/{labelId}")
    @ResponseStatus(HttpStatus.OK)
    public LabelDTO readLabel(@Parameter(name = "labelId", description = "the type label id to read") @PathVariable Long labelId) {
        return labelService.read(labelId);
    }

    @Operation(summary = "delete the label", description = "Delete label, it take input id label")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "204", description = "No content"),
            @ApiResponse(responseCode = "400", description = "Request sent by the label was syntactically incorrect"),
            @ApiResponse(responseCode = "404", description = "Resource access does not exist"),
            @ApiResponse(responseCode = "500", description = "Internal server error during request processing")})
    @DeleteMapping("/{labelId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteLabel(@Parameter(name = "labelId", description = "the label id deleted") @PathVariable Long labelId) {
        labelService.delete(labelId);
    }

    @Operation(summary = "Read all label", description = "It take input param of the page and return this list related")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Success"),
            @ApiResponse(responseCode = "500", description = "Internal server error during request processing")})
    @ResponseStatus(HttpStatus.OK)
    @GetMapping
    public Page<LabelDTO> readAllLabel(
            Pageable pageable,
            @Parameter(name = "referentielType", description = "value of referentielType used to filter list label") @RequestParam(value = "referentielType", required = false) ReferentielType referentielType,
            @Parameter(name = "libelle", description = "value of label used to filter list label") @RequestParam(value = "libelle", required = false) String label,
            @Parameter(name = "code", description = "value of code used to filter list label") @RequestParam(value = "code", required = false) String code,
            @Parameter(name = "sortDirection", description = "value of sortDirection used to filter list label") @RequestParam(value = "sortDirection", required = false) String sortDirection,
            @Parameter(name = "parentId", description = "value of parentId used to filter list label") @RequestParam(value = "parentId", required = false) Long parentId,
            @Parameter(name = "sortProperty", description = "value of sortProperty used to filter list label") @RequestParam(value = "sortProperty", required = false) String sortProperty
            )
    {
        System.out.println("libelle "+ label);
        return labelService.readAll(pageable, referentielType, label, code, sortDirection, sortProperty, parentId);
    }

    @Operation(summary = "Read all referentiel type", description = "It take input param of the page and return this list related")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Success"),
            @ApiResponse(responseCode = "500", description = "Internal server error during request processing")})
    @ResponseStatus(HttpStatus.OK)
    @GetMapping("/referentielTypes")
    public List<ReferentielType> readAllReferentielType() {
        return List.of(ReferentielType.values());
    }

    @Operation(summary = "View label image", description = "this endpoint is used to view a label image inline.")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Success"),
            @ApiResponse(responseCode = "404", description = "Label or image not found"),
            @ApiResponse(responseCode = "500", description = "Internal server error")})
    @GetMapping(value = "/{labelId}/image")
    @ResponseStatus(HttpStatus.OK)
    public ResponseEntity<InputStreamResource> readImage(
            @Parameter(description = "Identifiant of label", required = true) @PathVariable("labelId") Long labelId) {

        DownloadFile downloadFile = labelService.readImage(labelId);
        String fileName = downloadFile.getFileName().toLowerCase();

        MediaType mediaType = MediaType.APPLICATION_OCTET_STREAM;
        if (fileName.endsWith(".png")) {
            mediaType = MediaType.IMAGE_PNG;
        } else if (fileName.endsWith(".jpg") || fileName.endsWith(".jpeg")) {
            mediaType = MediaType.IMAGE_JPEG;
        } else if (fileName.endsWith(".gif")) {
            mediaType = MediaType.IMAGE_GIF;
        }

        String headerValues = "inline; filename=\"" + downloadFile.getFileName() + "\"";

        return ResponseEntity.ok()
                .contentType(mediaType)
                .header(HttpHeaders.CONTENT_DISPOSITION, headerValues)
                .body(new InputStreamResource(downloadFile.getInputStream()));
    }

    @Data
    public static class SortModel {
        private String direction;
        private String property;
    }
}
