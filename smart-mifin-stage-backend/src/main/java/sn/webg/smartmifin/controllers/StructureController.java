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
import sn.webg.smartmifin.models.StructureDTO;
import sn.webg.smartmifin.models.Response;
import sn.webg.smartmifin.services.StructureService;

import java.util.Map;

@RestController
@RequestMapping("/structures")
@Tag(name = "structure-controller", description = "structure controller")
@RequiredArgsConstructor
public class StructureController {
    private final StructureService structureService;

    @Operation(summary = "Create structure", description = "this endpoint take input structure and save it")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "201", description = "Success"),
            @ApiResponse(responseCode = "400", description = "Request sent by the structure was syntactically incorrect"),
            @ApiResponse(responseCode = "500", description = "Internal server error during request processing")})
    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Response<Object> create(@RequestBody StructureDTO structure) {
        try {
            var dto = structureService.create(structure);
            return Response.ok().setPayload(dto).setMessage("Structure créé");
        }
        catch (Exception ex){
            return Response.badRequest().setMessage(ex.getMessage());
        }

    }

    @PutMapping("/{structureId}")
    @ResponseStatus(HttpStatus.OK)
    public Response<Object> update(@Parameter(name = "structureId", description = "the structure id to updated") @PathVariable Long structureId, @RequestBody StructureDTO structure) {
        structure.setId(structureId);
        try {
            var dto = structureService.update(structure);
            return Response.ok().setPayload(dto).setMessage("Structure modifié");
        }
        catch (Exception ex){
            return Response.badRequest().setMessage(ex.getMessage());
        }

    }

    @Operation(summary = "Read the structure", description = "This endpoint is used to read structure, it take input id structure")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Success"),
            @ApiResponse(responseCode = "400", description = "Request sent by the client was syntactically incorrect"),
            @ApiResponse(responseCode = "404", description = "Resource access does not exist"),
            @ApiResponse(responseCode = "500", description = "Internal server error during request processing")})
    @GetMapping("/{structureId}")
    @ResponseStatus(HttpStatus.OK)
    public Response<Object> read(@Parameter(name = "structureId", description = "the type structure id to read") @PathVariable Long structureId) {
        try {
            var dto = structureService.read(structureId);
            return Response.ok().setPayload(dto).setMessage("Structure trouvé");
        }
        catch (Exception ex){
            return Response.badRequest().setMessage(ex.getMessage());
        }
    }

    @Operation(summary = "delete the structure", description = "Delete structure, it take input id structure")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "204", description = "No content"),
            @ApiResponse(responseCode = "400", description = "Request sent by the structure was syntactically incorrect"),
            @ApiResponse(responseCode = "404", description = "Resource access does not exist"),
            @ApiResponse(responseCode = "500", description = "Internal server error during request processing")})
    @DeleteMapping("/{structureId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@Parameter(name = "structureId", description = "the structure id deleted") @PathVariable Long structureId) {
        structureService.delete(structureId);
    }

    @Operation(summary = "Read all structure", description = "It take input param of the page and return this list related")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Success"),
            @ApiResponse(responseCode = "500", description = "Internal server error during request processing")})
    @ResponseStatus(HttpStatus.OK)
    @GetMapping
    public Response<Object> readAll(
            @RequestParam Map<String,String> searchParams,
            Pageable pageable) {
        var page = structureService.readAll(searchParams, pageable);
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


}
