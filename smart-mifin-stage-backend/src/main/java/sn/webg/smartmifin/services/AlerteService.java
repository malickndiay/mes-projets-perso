package sn.webg.smartmifin.services;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import sn.webg.smartmifin.entities.UserEntity;
import sn.webg.smartmifin.entities.enums.Priority;
import sn.webg.smartmifin.entities.enums.TypeAlerte;
import sn.webg.smartmifin.models.AlerteDTO;

import java.util.Date;
import java.util.List;

public interface AlerteService {

    Page<AlerteDTO> readAll(Pageable pageable, String message, Date date, String critere, Date endDate,
                            Boolean read, Priority priority, String username);

    void setAlertToRead(Long alertId);

    /**
     * Génère des alertes pour une liste d'utilisateurs.
     * <p>
     * Si un template est configuré pour ce type d'alerte, son message et sa priorité sont utilisés,
     * et ses destinataires configurés (profils/utilisateurs) prennent le dessus sur la liste fournie.
     * Sinon, un message et une priorité par défaut sont appliqués automatiquement.
     *
     * @param typeAlerte Type de l'alerte à générer
     * @param libelle    Libellé du contenu concerné (substitué au tag LIBELLE)
     * @param users      Destinataires par défaut (ignorés si le template en définit d'autres)
     */
    void genererAlerte(TypeAlerte typeAlerte, String libelle, List<UserEntity> users);
}
