package sn.webg.smartmifin.services.impl;


import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import sn.webg.smartmifin.entities.OrganigrammeEntity;
import sn.webg.smartmifin.entities.enums.TypeOperation;
import sn.webg.smartmifin.exceptions.ResourceNotFoundException;
import sn.webg.smartmifin.mappers.OrganigrammeMapper;
import sn.webg.smartmifin.models.OrganigrammeDTO;
import sn.webg.smartmifin.models.responses.AchiveUniteDto;
import sn.webg.smartmifin.repositories.OrganigrammeRepository;
import sn.webg.smartmifin.repositories.TypeUniteRepository;
import sn.webg.smartmifin.services.OrganigrammeService;

import java.util.*;
import java.util.stream.Collectors;

@Service
@Transactional
@RequiredArgsConstructor
@Slf4j
public class OrganigrammeServiceImpl implements OrganigrammeService {
    private final OrganigrammeRepository organigrammeRepository;
    private final OrganigrammeMapper organigrammeMapper;

    private final TypeUniteRepository typeUniteRepository;

    @Override
    public OrganigrammeDTO create(OrganigrammeDTO organigrammeDTO) {
        // Vérifiez d'abord s'il n'y a aucun élément dans la table
        if (organigrammeRepository.findAll().isEmpty()) {
            var organigramme = organigrammeMapper.asEntity(organigrammeDTO);
            organigramme.setId(null);
            organigramme.setNiveau(1L);
            organigramme.setOrdre(0);
            organigramme = organigrammeRepository.save(organigramme);
            log.info("Élément créé avec succès.");
            return organigrammeMapper.asDto(organigramme);
        }
        return null;
    }

@Override
public OrganigrammeDTO createChildrens(Long parentId, OrganigrammeDTO organigrammeDTO) {
    var parent = organigrammeRepository.findById(parentId)
            .orElseThrow(() -> new ResourceNotFoundException(String.format("Impossible de trouver le répertoire parent avec l'ID %d", parentId)));
    // Création de l'enfant à partir du DTO
    var child = organigrammeMapper.asEntity(organigrammeDTO);
    // Association de l'organigramme parent à l'enfant
    child.setNiveau(parent.getNiveau() + 1);
    child.setOrganigramme(parent);
    if (organigrammeDTO.getOrdre() != null) {
        child.setOrdre(organigrammeDTO.getOrdre());
    } else {
        // Si aucun ordre n'est spécifié, mettre à la fin
        Integer maxOrdre = organigrammeRepository.findByOrganigrammeIdAndNiveau(parentId, child.getNiveau())
                .stream()
                .map(OrganigrammeEntity::getOrdre)
                .filter(Objects::nonNull)
                .max(Integer::compareTo)
                .orElse(0);
        child.setOrdre(maxOrdre + 1);
    }
    // Association du type d'unité à l'enfant
    if (organigrammeDTO.getTypeUnite() != null) {
        var typeUnite = typeUniteRepository.findById(organigrammeDTO.getTypeUnite().getId())
                .orElseThrow(() -> new ResourceNotFoundException(String.format("Impossible de trouver le type d'unité avec l'ID %d", organigrammeDTO.getTypeUnite().getId())));
        child.setTypeUnite(typeUnite);
    }
    organigrammeRepository.save(child);
    return organigrammeMapper.asDto(parent);
}

    @Override
    public OrganigrammeDTO update(Long id, OrganigrammeDTO organigrammeDTO) {
        var existingOrganigramme = organigrammeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(String.format("Impossible de trouver le organigramme avec id %d", id)));
        var parentEntity = organigrammeRepository.findById(id).orElseThrow().getOrganigramme();
        var organigramme = organigrammeMapper.asEntity(organigrammeDTO);
        organigramme.setArchiveUnite(existingOrganigramme.getArchiveUnite());
        organigramme.setId(id);
        organigramme.setOrganigramme(parentEntity);
        return organigrammeMapper.asDto(organigrammeRepository.save(organigramme));
    }

    @Override
    public OrganigrammeDTO archiveToUnite(Long id, OrganigrammeDTO organigrammeDTO) {
        var existingOrganigramme = organigrammeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(String.format("Impossible de trouver le répertoire avec id %d", id)));
        TypeOperation typeOperation = organigrammeDTO.getTypeOperationArchive();
        if (typeOperation == TypeOperation.CHANGEMENT_NOM) {
            // Logique pour le changement de nom
           List<AchiveUniteDto> listArchiveEntry = existingOrganigramme.getArchiveUnite();
//            String nomActuel = existingOrganigramme.getName();
            Date dateActuel = new Date();
            AchiveUniteDto archiveEntry = AchiveUniteDto.builder()
                    .ancienNom(existingOrganigramme.getName())
                    .nomActuel(organigrammeDTO.getName())
                    .dateActuel(dateActuel)
                    .heureActuel(new Date(dateActuel.getTime()))
                    .typeOperation(TypeOperation.CHANGEMENT_NOM)
                    .build();
            listArchiveEntry.add(archiveEntry);
            existingOrganigramme.setName(organigrammeDTO.getName());
            log.info("Type Operation est : {}",TypeOperation.CHANGEMENT_NOM);

            return organigrammeMapper.asDto(organigrammeRepository.save(existingOrganigramme));
        } else {
            return supprimerUniteAvecEnfants(id);

        }
    }
    @Override
    public OrganigrammeDTO read(Long organigrammeId) {
        return organigrammeMapper.asDto(
                organigrammeRepository.findById(organigrammeId)
                        .orElseThrow(() -> new ResourceNotFoundException(String.format("Impossible de trouver le repertoire avec id %d", organigrammeId))));
    }

    @Override
    public void delete(Long organigrammeId) {
        try {
            if (!organigrammeRepository.existsById(organigrammeId)) {
                throw new RuntimeException(String.format("Impossible de trouver le répertoire avec id %d",organigrammeId));
            }
            // Récupère l'entité TypeUnite à supprimer
            var organigramme = organigrammeRepository.findById(organigrammeId).orElseThrow();
            // Supprime la référence au parent s'il existe
            if (organigramme.getOrganigramme() != null) {
                organigramme.setOrganigramme(null);
            }
            // Supprime l'entité TypeUnite
            organigrammeRepository.deleteById(organigrammeId);

        } catch (IllegalArgumentException ex) {
            throw new RuntimeException(String.format("Impossible de trouver le répertoire avec id %d", organigrammeId));
        }
    }


@Override
public List<OrganigrammeDTO> readParentsOnly() {
    // Modification du tri initial pour inclure niveau et ordre
    var allOrganigrammes = organigrammeRepository.findAll(
            PageRequest.of(0, 500,
                    Sort.by("niveau").ascending()
                            .and(Sort.by("ordre").ascending())
            )
    );
    var organigrammeWithChildren = new ArrayList<OrganigrammeEntity>();
    allOrganigrammes.forEach(parent -> {
        organigrammeWithChildren.add(parent);
        var children = allOrganigrammes.stream()
                .filter(child -> Objects.nonNull(child.getOrganigramme())
                        && child.getOrganigramme().getId().equals(parent.getId()))
                .sorted(Comparator.comparing(OrganigrammeEntity::getOrdre,
                        Comparator.nullsLast(Integer::compareTo)))
                .collect(Collectors.toList());
        organigrammeWithChildren.addAll(children);
    });
    return organigrammeMapper.parse(organigrammeWithChildren);
}


    @Override
    public List<OrganigrammeDTO> readAll() {
        var organigramme = organigrammeRepository.findAll()
                .stream()
                .collect(Collectors.toList());

        return organigrammeMapper.parse(organigramme);
    }public OrganigrammeDTO supprimerUniteAvecEnfants(Long id) {
        var uniteASupprimer = organigrammeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(String.format("Impossible de trouver le répertoire avec id %d", id)));
        uniteASupprimer.setIsArchived(true);
        archiverUniteEnfants(uniteASupprimer.getId());
        return organigrammeMapper.asDto(organigrammeRepository.save(uniteASupprimer));
    }

   private void archiverUniteEnfants(Long parentId) {
    List<OrganigrammeEntity> enfants = organigrammeRepository.findByOrganigrammeId(parentId);
    for (OrganigrammeEntity enfant : enfants) {
        List<OrganigrammeEntity> sousEnfants = organigrammeRepository.findByOrganigrammeId(enfant.getId());
        if (sousEnfants.isEmpty()) {
            enfant.setIsArchived(true);
            organigrammeRepository.save(enfant);
        } else {
            enfant.setIsArchived(true);
            organigrammeRepository.save(enfant);
            archiverUniteEnfants(enfant.getId());
        }
    }
}

    public OrganigrammeDTO desarchiveUniteAvecEnfants(Long id) {
        var uniteADesarchiver = organigrammeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(String.format("Impossible de trouver le répertoire avec id %d", id)));
        uniteADesarchiver.setIsArchived(false);
        desarchiveUniteEnfants(uniteADesarchiver.getId());
        return organigrammeMapper.asDto(organigrammeRepository.save(uniteADesarchiver));
    }
    private void desarchiveUniteEnfants(Long parentId) {
        List<OrganigrammeEntity> enfants = organigrammeRepository.findByOrganigrammeId(parentId);
        for (OrganigrammeEntity enfant : enfants) {
            List<OrganigrammeEntity> sousEnfants = organigrammeRepository.findByOrganigrammeId(enfant.getId());
            if (sousEnfants.isEmpty()) {
                enfant.setIsArchived(false);
                organigrammeRepository.save(enfant);
            } else {
                enfant.setIsArchived(false);
                organigrammeRepository.save(enfant);
                desarchiveUniteEnfants(enfant.getId());
            }
        }
    }
}





