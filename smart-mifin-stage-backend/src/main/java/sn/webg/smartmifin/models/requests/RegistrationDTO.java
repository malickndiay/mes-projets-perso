package sn.webg.smartmifin.models.requests;

import lombok.Data;

@Data
public class RegistrationDTO {
    private String login;
    private String password;
    private String nomComplet;
    private String telephone;
}
