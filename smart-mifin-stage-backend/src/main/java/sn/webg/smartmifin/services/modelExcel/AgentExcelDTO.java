package sn.webg.smartmifin.services.modelExcel;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonInclude;
import com.khoutech.openexcel.annotations.CellIndex;
import com.opencsv.bean.CsvBindByName;
import com.opencsv.bean.CsvBindByPosition;
import lombok.*;
import lombok.experimental.Accessors;

import java.util.Date;

@Data
@Builder
@Accessors(chain = true)
@NoArgsConstructor
@AllArgsConstructor
@ToString
//exclure les propriétés ayant des valeurs nulles / vides ou par défaut.
@JsonInclude(value = JsonInclude.Include.NON_NULL)
@JsonIgnoreProperties(ignoreUnknown = true)
public class AgentExcelDTO {
    @CellIndex(index = 0)
    @CsvBindByPosition(position = 0)
    @CsvBindByName(column = "MATRICULE")
    private String matricule;

    @CellIndex(index = 1)
    @CsvBindByPosition(position = 1)
    @CsvBindByName(column = "PRENOMS")
    private String prenom;

    @CellIndex(index = 2)
    @CsvBindByPosition(position = 2)
    @CsvBindByName(column = "NOM")
    private String nom;

    @CellIndex(index = 3)
    @CsvBindByPosition(position = 3)
    @CsvBindByName(column = "SEXE")
    private String sexe;

    @CellIndex(index = 4)
    @CsvBindByPosition(position = 4)
    @CsvBindByName(column = "AGE")
    private Integer age;

    @CellIndex(index = 5)
    @CsvBindByPosition(position = 5)
    @CsvBindByName(column = "DATE NAISSANCE")
    private Date dateNaissance;

    @CellIndex(index = 6)
    @CsvBindByPosition(position = 6)
    @CsvBindByName(column = "LIEU DE NAISSANCE")
    private String lieuNaissance;

    @CellIndex(index = 7)
    @CsvBindByPosition(position = 7)
    @CsvBindByName(column = "ANNEE RETRAITE")
    private String anneeRetraite;

    @CellIndex(index = 8)
    @CsvBindByPosition(position = 8)
    @CsvBindByName(column = "CORPS")
    private String corps;

    @CellIndex(index = 9)
    @CsvBindByPosition(position = 9)
    @CsvBindByName(column = "GRADE")
    private String grade;

    @CellIndex(index = 10)
    @CsvBindByPosition(position = 10)
    @CsvBindByName(column = "ECHELON")
    private String echelon;

    @CellIndex(index = 11)
    @CsvBindByPosition(position = 11)
    @CsvBindByName(column = "INDICE")
    private Double indice;

    @CellIndex(index = 12)
    @CsvBindByPosition(position = 12)
    @CsvBindByName(column = "CODE UNITE")
    private String codeUnite;

    @CellIndex(index = 13)
    @CsvBindByPosition(position = 13)
    @CsvBindByName(column = "UNITE")
    private String unite;

    @CellIndex(index = 14)
    @CsvBindByPosition(position = 14)
    @CsvBindByName(column = "FAMILLE PROFESSIONNELLE")
    private String famillePro;

    @CellIndex(index = 15)
    @CsvBindByPosition(position = 15)
    @CsvBindByName(column = "INTITULES DES EMPLOIS")
    private String emploie;

    @CellIndex(index = 16)
    @CsvBindByPosition(position = 16)
    @CsvBindByName(column = "POSTE DE TRAVAIL")
    private String poste;

    @CellIndex(index = 17)
    @CsvBindByPosition(position = 17)
    @CsvBindByName(column = "DATE DERNIER AVANCEMENT")
    private Date dateAvancement;

//    @CellIndex(index = 13)
//    @CsvBindByPosition(position = 13)
//    @CsvBindByName(column = "LIBELLE UNITE")
//    private String libelle_unite;

    @CellIndex(index = 18)
    @CsvBindByPosition(position = 18)
    @CsvBindByName(column = "DATE D'AFFECTATION")
    private Date dateAffectation;

    @CellIndex(index = 19)
    @CsvBindByPosition(position = 19)
    @CsvBindByName(column = "PROMOTION")
    private String promotion;

//    @CellIndex(index = 17)
//    @CsvBindByPosition(position = 17)
//    @CsvBindByName(column = "FORMATIONS EFFECTUEES")
//    private String formation;
//
//    @CellIndex(index = 18)
//    @CsvBindByPosition(position = 18)
//    @CsvBindByName(column = "DIPLÔMES OBTENUS")
//    private String diplomes;
//
//    @CellIndex(index = 19)
//    @CsvBindByPosition(position = 19)
//    @CsvBindByName(column = "FORMATIONS SOUHAITEES")
//    private String formation_souhaite;

    @CellIndex(index = 20)
    @CsvBindByPosition(position = 20)
    @CsvBindByName(column = "POSITIONS")
    private String position;

//    @CellIndex(index = 20)
//    @CsvBindByPosition(position = 20)
//    @CsvBindByName(column = "SITUATION MEDICALE")
//    private String situation_medicale;

//    @CellIndex(index = 21)
//    @CsvBindByPosition(position = 21)
//    @CsvBindByName(column = "SANCTIONS POSITIVES")
//    private String sanction_positive;
//
//    @CellIndex(index = 22)
//    @CsvBindByPosition(position = 22)
//    @CsvBindByName(column = "SANCTIONS NEGATIVES")
//    private String sanction_negative;

    @CellIndex(index = 21)
    @CsvBindByPosition(position = 21)
    @CsvBindByName(column = "NUMERO SOMMIER")
    private String soumier;

//    @CellIndex(index = 24)
//    @CsvBindByPosition(position = 24)
//    @CsvBindByName(column = "ADMIS CONCOURS")
//    private String admis_concours;

//    @CellIndex(index = 25)
//    @CsvBindByPosition(position = 25)
//    @CsvBindByName(column = "DATE DERNIER AVANCEMENT2")
//    private Date date_dernier_avancement2;

//    @CellIndex(index = 24)
//    @CsvBindByPosition(position = 24)
//    @CsvBindByName(column = "TYPE AVANCEMENT")
//    private String type_avancement;

//    @CellIndex(index = 25)
//    @CsvBindByPosition(position = 25)
//    @CsvBindByName(column = "DUREE  REQUISE")
//    private String duree_requise;

//    @CellIndex(index = 26)
//    @CsvBindByPosition(position = 26)
//    @CsvBindByName(column = "DATE PROCHAIN  AVANCEMENT")
//    private String date_prochain_avancement;

    @CellIndex(index = 22)
    @CsvBindByPosition(position = 22)
    @CsvBindByName(column = "GRADE ATTENDU")
    private String grade_attendu;

    @CellIndex(index = 23)
    @CsvBindByPosition(position = 23)
    @CsvBindByName(column = "ECHELON ATTENDU")
    private String echelon_attendu;

//    @CellIndex(index = 30)
//    @CsvBindByPosition(position = 30)
//    @CsvBindByName(column = "GRADE ATTENDU2")
//    private String grade_attendu2;

}
