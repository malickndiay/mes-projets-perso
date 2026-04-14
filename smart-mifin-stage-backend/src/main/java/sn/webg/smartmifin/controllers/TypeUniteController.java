package sn.webg.smartmifin.controllers;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import sn.webg.smartmifin.models.Response;
import sn.webg.smartmifin.models.TypeUniteDTO;
import sn.webg.smartmifin.services.TypeUniteService;

import java.util.List;

@RestController
@RequestMapping("/typeUnite")
@Tag(name = "typeUnite-controller", description = "typeUnite controller")
@RequiredArgsConstructor
public class TypeUniteController {
    private final TypeUniteService typeUniteService;

    @Operation(summary = "Create typeUnite", description = "this endpoint take input typeUnite and save it")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "201", description = "Success"),
            @ApiResponse(responseCode = "400", description = "Request sent by typeUnite was syntactically incorrect"),
            @ApiResponse(responseCode = "500", description = "Internal server error during request processing")})
    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public TypeUniteDTO createTypeUnite(@RequestBody TypeUniteDTO typeUniteDTO) {
        return typeUniteService.create(typeUniteDTO);
    }

    @Operation(summary = "Create childrenUnite", description = "this endpoint take input typeUnite and save it")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "201", description = "Success"),
            @ApiResponse(responseCode = "400", description = "Request sent by the typeUnite was syntactically incorrect"),
            @ApiResponse(responseCode = "500", description = "Internal server error during request processing")})
    @PostMapping("/{typeUniteId}")
    @ResponseStatus(HttpStatus.CREATED)
    public TypeUniteDTO createChildrenTypeUnite(@PathVariable Long typeUniteId, @RequestBody TypeUniteDTO typeUnite) {
        return typeUniteService.createChildrenTypeUnite(typeUniteId, typeUnite);
    }

    @PutMapping("/{typeUniteId}")
    @ResponseStatus(HttpStatus.OK)
    public TypeUniteDTO updateTypeUnite(@Parameter(name = "typeUniteId", description = "the typeUnite id to updated") @PathVariable Long typeUniteId, @RequestBody TypeUniteDTO typeUniteDTO) {
        return typeUniteService.update(typeUniteId, typeUniteDTO);
    }

    @Operation(summary = "Read the typeUnite", description = "This endpoint is used to read typeUnite, it take input id typeUnite")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Success"),
            @ApiResponse(responseCode = "400", description = "Request sent by the client was syntactically incorrect"),
            @ApiResponse(responseCode = "404", description = "Resource access does not exist"),
            @ApiResponse(responseCode = "500", description = "Internal server error during request processing")})
    @GetMapping("/{typeUniteId}")
    @ResponseStatus(HttpStatus.OK)
    public TypeUniteDTO readTypeUnite(@Parameter(name = "typeUniteId", description = "the type typeUnite id to read") @PathVariable Long typeUniteId) {
        return typeUniteService.read(typeUniteId);
    }

    @Operation(summary = "delete the typeUnite", description = "Delete typeUnite, it take input id typeUnite")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "204", description = "No content"),
            @ApiResponse(responseCode = "400", description = "Request sent by the action was syntactically incorrect"),
            @ApiResponse(responseCode = "404", description = "Resource access does not exist"),
            @ApiResponse(responseCode = "500", description = "Internal server error during request processing")})
    @DeleteMapping("/{typeUniteId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteTypeUnite(@Parameter(name = "typeUniteId", description = "the typeUnite id deleted") @PathVariable Long typeUniteId) {
        typeUniteService.delete(typeUniteId);
    }

    @Operation(summary = "Read all parents typeUnites", description = "It take input param of the page and return this list related")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Success"),
            @ApiResponse(responseCode = "500", description = "Internal server error during request processing")})
    @ResponseStatus(HttpStatus.OK)
    @GetMapping
    public List<TypeUniteDTO> readParentsTypeUniteOnly() {
        return typeUniteService.readParentsOnly();
    }

    @Operation(summary = "Read all typeUnites", description = "It take input param of the page and return this list related")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Success"),
            @ApiResponse(responseCode = "500", description = "Internal server error during request processing")})
    @ResponseStatus(HttpStatus.OK)
    @GetMapping("/allListOfTypeUnite")
    public Response<Object> readAllTypeUnites() {
        var results = typeUniteService.readAll();
        Response<Object> response = Response
                .ok().setPayload(results);
        return response;
    }
}
