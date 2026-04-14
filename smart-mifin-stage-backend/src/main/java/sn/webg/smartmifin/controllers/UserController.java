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
import sn.webg.smartmifin.models.Response;
import sn.webg.smartmifin.models.UpdatePasswordDTO;
import sn.webg.smartmifin.models.UserDTO;
import sn.webg.smartmifin.services.UserService;

import java.util.Map;

@RestController
@RequestMapping("/users")
@Tag(name = "user-controller", description = "user controller")
@RequiredArgsConstructor
public class UserController {
    private final UserService userService;

    @Operation(summary = "Create user", description = "this endpoint take input user and save it")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "201", description = "Success"),
            @ApiResponse(responseCode = "400", description = "Request sent by the type user was syntactically incorrect"),
            @ApiResponse(responseCode = "500", description = "Internal server error during request processing")})
    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Response<Object>createUser(@RequestBody UserDTO user) {
        try {
            var dto = userService.createUser(user);
            return Response.ok().setPayload(dto).setMessage("Utilisateur enregistré");
        }
        catch (Exception ex){
            return Response.badRequest().setMessage(ex.getMessage());
        }

    }

    @PutMapping("/{userId}")
    @ResponseStatus(HttpStatus.OK)
    public Response<Object> updateUser(@Parameter(name = "userId", description = "the user id updated") @PathVariable Long userId,
                              @RequestBody UserDTO user) {
        user.setId(userId);
        try {
            var dto = userService.updateUser(user);
            return Response.ok().setPayload(dto).setMessage("Utilisateur modifié");
        }
        catch (Exception ex){
            return Response.badRequest().setMessage(ex.getMessage());
        }
    }
    @Operation(summary = "Read the user", description = "This endpoint is used to read user  it take input id user")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Success"),
            @ApiResponse(responseCode = "400", description = "Request sent by the user was syntactically incorrect"),
            @ApiResponse(responseCode = "404", description = "Resource access does not exist"),
            @ApiResponse(responseCode = "500", description = "Internal server error during request processing")})
    @GetMapping("/{userId}")
    @ResponseStatus(HttpStatus.OK)
    public Response<Object> readUser(@Parameter(name = "userId", description = "the user id to read") @PathVariable Long userId) {
        try {
            var dto = userService.readUser(userId);
            return Response.ok().setPayload(dto).setMessage("Utilisateur trouvé");
        }
        catch (Exception ex){
            return Response.badRequest().setMessage(ex.getMessage());
        }
    }

    @Operation(summary = "delete the user", description = "Delete user , it take input   id user")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "204", description = "No content"),
            @ApiResponse(responseCode = "400", description = "Request sent by the user was syntactically incorrect"),
            @ApiResponse(responseCode = "404", description = "Resource access does not exist"),
            @ApiResponse(responseCode = "500", description = "Internal server error during request processing")})
    @DeleteMapping("/{userId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteUser(@Parameter(name = "userId", description = "the user id deleted") @PathVariable Long userId) {
        userService.deleteUser(userId);
    }

    @Operation(summary = "Read all users", description = "It take input param of the page and return this list related")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Success"),
            @ApiResponse(responseCode = "500", description = "Internal server error during request processing")})
    @ResponseStatus(HttpStatus.OK)
    @GetMapping
    public Response<Object> readAllUser(
            @RequestParam Map<String,String> searchParams,
            Pageable pageable
    )

    {
        var page = userService.readAllUsers(searchParams, pageable, null);
        Response.PageMetadata metadata = Response.PageMetadata.builder()
                .number(page.getNumber())
                .totalElements(page.getTotalElements())
                .size(page.getSize())
                .totalPages(page.getTotalPages())
                .build();
        Response<Object> response = Response
                .ok().setPayload(page.getContent())
                .setMetadata(metadata);
        return response;
    }

    @Operation(summary = "Active or desactive user", description = "this endpoint take input user id and active or desactive it")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "201", description = "Success"),
            @ApiResponse(responseCode = "400", description = "Request sent by the type user was syntactically incorrect"),
            @ApiResponse(responseCode = "500", description = "Internal server error during request processing")})
    @PutMapping("/activeOrDesactive/{userId}")
    @ResponseStatus(HttpStatus.OK)
    public void activeOrDesactive(@PathVariable Long userId) {
        userService.activeOrDesactiveUser(userId);
    }

    @Operation(summary = "Active or desactive user", description = "this endpoint take input user id and active or desactive it")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "201", description = "Success"),
            @ApiResponse(responseCode = "400", description = "Request sent by the type user was syntactically incorrect"),
            @ApiResponse(responseCode = "500", description = "Internal server error during request processing")})
    @PutMapping()
    @ResponseStatus(HttpStatus.OK)
    public void updatePassword(@RequestBody UpdatePasswordDTO user) {
        userService.updatePassWordUser(user);
    }

    @Operation(summary = "Update agent password by ID", description = "This endpoint updates the agent password using their ID")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Success"),
            @ApiResponse(responseCode = "400", description = "Request sent by the client was syntactically incorrect"),
            @ApiResponse(responseCode = "404", description = "Agent not found"),
            @ApiResponse(responseCode = "500", description = "Internal server error during request processing")
    })
    @PutMapping("/{agentId}/password")
    @ResponseStatus(HttpStatus.OK)
    public void updateAgentPassword(@PathVariable Long agentId, @RequestBody UpdatePasswordDTO user) {
        userService.updateAgentPasswordById(agentId, user);
    }
}
