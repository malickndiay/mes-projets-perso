package sn.webg.smartmifin.services;

import sn.webg.smartmifin.models.OrganigrammeDTO;

import java.util.List;

public interface OrganigrammeService {
    OrganigrammeDTO create(OrganigrammeDTO organigrammeDTO);
    OrganigrammeDTO createChildrens(Long parentId, OrganigrammeDTO childrens);
    OrganigrammeDTO update(Long id, OrganigrammeDTO organigrammeDTO);
    OrganigrammeDTO read(Long organigrammeId);
    void delete(Long organigrammeId);
    List<OrganigrammeDTO> readParentsOnly();
    List<OrganigrammeDTO> readAll();
    OrganigrammeDTO archiveToUnite(Long id, OrganigrammeDTO organigrammeDTO) ;

    OrganigrammeDTO desarchiveUniteAvecEnfants(Long id);


}
