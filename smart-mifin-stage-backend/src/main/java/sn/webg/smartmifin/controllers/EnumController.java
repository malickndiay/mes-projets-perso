package sn.webg.smartmifin.controllers;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import sn.webg.smartmifin.entities.enums.ReferentielType;

import java.util.List;

@RestController
@RequestMapping("/enums")
@Tag(name = "enums-controller", description = "Controller pour recuperer les valeurs des enumerations")
@RequiredArgsConstructor
public class EnumController {

    @Operation(summary = "Read all referentiel type", description = "It take input param of the page and return this list related")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Success"),
            @ApiResponse(responseCode = "500", description = "Internal server error during request processing")})
    @ResponseStatus(HttpStatus.OK)
    @GetMapping("/referentielTypes")
    public List<ReferentielType> readAllReferentielType() {
        return List.of(ReferentielType.values());
    }


}
