package sn.webg.smartmifin.controllers;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import sn.webg.smartmifin.entities.enums.TypeUnite;
import sn.webg.smartmifin.models.UniteDTO;
import sn.webg.smartmifin.services.UniteService;

import javax.servlet.http.HttpServletResponse;
import java.io.IOException;
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.time.format.DateTimeFormatter;
import java.util.List;

@RestController
@RequestMapping("/unites")
@Tag(name = "Unite-controller", description = "unite controller")
@RequiredArgsConstructor
public class UniteController {
    private final UniteService uniteService;

    private final ObjectMapper objectMapper;

    @Operation(summary = "Create unite", description = "this endpoint take input unite and save it")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "201", description = "Success"),
            @ApiResponse(responseCode = "400", description = "Request sent by the type cadre logique was syntactically incorrect"),
            @ApiResponse(responseCode = "500", description = "Internal server error during request processing")})
    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public UniteDTO createUnite(@RequestBody UniteDTO unite) {
        return uniteService.create(unite);
    }

    @PutMapping("/{uniteId}")
    @ResponseStatus(HttpStatus.OK)
    public UniteDTO updateUnit(@Parameter(name = "uniteId", description = "the unite id updated") @PathVariable Long uniteId,
                                    @RequestBody UniteDTO unite) {
        unite.setId(uniteId);
        return uniteService.update(unite);
    }

    @Operation(summary = "Read the unite", description = "This endpoint is used to read unite it take input id unite")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Success"),
            @ApiResponse(responseCode = "400", description = "Request sent by the client was syntactically incorrect"),
            @ApiResponse(responseCode = "404", description = "Resource access does not exist"),
            @ApiResponse(responseCode = "500", description = "Internal server error during request processing")})
    @GetMapping("/{uniteId}")
    @ResponseStatus(HttpStatus.OK)
    public UniteDTO readUnite(@Parameter(name = "uniteId", description = "the unite id to read") @PathVariable Long uniteId) {
        return uniteService.read(uniteId);
    }

    @Operation(summary = "delete the unite", description = "Delete unite, it take input id unite")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "204", description = "No content"),
            @ApiResponse(responseCode = "400", description = "Request sent by the unite was syntactically incorrect"),
            @ApiResponse(responseCode = "404", description = "Resource access does not exist"),
            @ApiResponse(responseCode = "500", description = "Internal server error during request processing")})
    @DeleteMapping("/{uniteId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteUnite(@Parameter(name = "uniteId", description = "the unite id deleted") @PathVariable Long uniteId) {
        uniteService.delete(uniteId);
    }

    @Operation(summary = "Read all structure", description = "It take input param of the page and return this list related")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Success"),
            @ApiResponse(responseCode = "500", description = "Internal server error during request processing")})
    @ResponseStatus(HttpStatus.OK)
    @GetMapping
    public Page<UniteDTO> readAll(
            Pageable pageable,
            @Parameter(name = "code", description = "value of label used to filter list unite") @RequestParam(value = "code", required = false) String code,
            @Parameter(name = "libelle", description = "value of label used to filter list unite") @RequestParam(value = "libelle", required = false) String libelle,
            @Parameter(name = "type unite", description = "value of type unite used to filter list unite") @RequestParam(value = "typeStructure", required = false) TypeUnite typeStructure,
            @Parameter(name = "idsToIgnore", description = "value of idsToIgnore used to filter list unite")@RequestParam(value = "idsToIgnore", required = false) List<Long> idsToIgnore,
            @Parameter(name = "structureTypeList", description = "list of structureType used to filter list unite") @RequestParam(value = "structureTypeList", required = false) List<TypeUnite> structureTypeList,
            @Parameter(name = "sortBy", description = "list of sortRequest used to filter list unite") @RequestParam(value = "sortBy", required = false) String sortBy,
            @Parameter(name = "ascending", description = "list of ascending used to filter list unite") @RequestParam(value = "ascending", required = false) Boolean ascending
            ) throws JsonProcessingException {
        return uniteService.readAll(pageable, code, libelle, typeStructure, idsToIgnore, structureTypeList, sortBy, ascending);
    }

    @Operation(summary = "Import unite", description = "this endpoint take input excel file and import it on database")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "201", description = "Success"),
            @ApiResponse(responseCode = "400", description = "Request sent by the phase was syntactically incorrect"),
            @ApiResponse(responseCode = "500", description = "Internal server error during request processing")})
    @PostMapping(path = "/import" ,consumes = {MediaType.MULTIPART_FORM_DATA_VALUE})
    @ResponseStatus(HttpStatus.CREATED)
    public void importUnite(
            @RequestParam("file") MultipartFile file) {
        uniteService.importUnite(file);
    }

    @GetMapping(value = "/export", produces = "text/csv")
    public void export(HttpServletResponse response,
                       @Parameter(name = "structure type", description = "value of structure type used to filter list structure") @RequestParam(value = "typeStructure", required = false) TypeUnite typeStructure) throws IOException {
        response.setContentType("text/csv");
        response.setCharacterEncoding("UTF-8");
        String fileName = String.format("Structures%s.csv", LocalDateTime.now(ZoneId.of("UTC")).format(DateTimeFormatter.ofPattern("yyyyMMddHHmmss")));
        response.addHeader("Content-Disposition", "attachment; filename=" + fileName);
        uniteService.exportUnite(response.getWriter(), typeStructure);
    }
}
