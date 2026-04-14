package sn.webg.smartmifin.services.impl;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import sn.webg.smartmifin.entities.TypeUniteEntity;
import sn.webg.smartmifin.exceptions.ResourceNotFoundException;
import sn.webg.smartmifin.mappers.TypeUniterMapper;
import sn.webg.smartmifin.models.TypeUniteDTO;
import sn.webg.smartmifin.repositories.TypeUniteRepository;
import sn.webg.smartmifin.services.TypeUniteService;

import java.util.ArrayList;
import java.util.List;
import java.util.Objects;
import java.util.stream.Collectors;

@Service
@Transactional
@RequiredArgsConstructor
@Slf4j
public class TypeUniteServiceImpl implements TypeUniteService {
    private final TypeUniteRepository typeUniteRepository;
    private final TypeUniterMapper typeUniterMapper;

  @Override

public TypeUniteDTO create(TypeUniteDTO typeUniteDTO) {
    if (typeUniteRepository.findAll().isEmpty()) {
        var typeUnite = typeUniterMapper.asEntity(typeUniteDTO);
        typeUnite.setId(null);
        typeUnite = typeUniteRepository.save(typeUnite);
        log.info("Élément créé avec succès.");
        return typeUniterMapper.asDto(typeUnite);
    }
      return null;
  }
    @Override
    public TypeUniteDTO createChildrenTypeUnite(Long parentId, TypeUniteDTO childrenTypeUnite) {
        var parent = typeUniteRepository.findById(parentId)
                .orElseThrow(() -> new ResourceNotFoundException(String.format("Impossible de trouver le repertoire parent id %d", parentId)));

        var child = typeUniterMapper.asEntity(childrenTypeUnite);

        child.setParent(parent);
        typeUniteRepository.save(child);
        return typeUniterMapper.asDto(parent);
    }
@Override
public TypeUniteDTO update(Long id, TypeUniteDTO typeUniteDTO) {
    var parentEntity = typeUniteRepository.findById(id).orElseThrow().getParent();
    var typeUnite = typeUniterMapper.asEntity(typeUniteDTO);
    typeUnite.setId(id);
    typeUnite.setParent(parentEntity);
    return typeUniterMapper.asDto(typeUniteRepository.save(typeUnite));
}

    @Override
    public TypeUniteDTO read(Long TypeUniteId) {
        return typeUniterMapper.asDto(
                typeUniteRepository.findById(TypeUniteId)
                        .orElseThrow(() -> new ResourceNotFoundException(String.format("Impossible de trouver le repertoire avec id %d", TypeUniteId))));
    }
    @Override
    public void delete(Long typeUniteId) {
        try {
            if (!typeUniteRepository.existsById(typeUniteId)) {
                throw new RuntimeException(String.format("Impossible de trouver le répertoire avec id %d", typeUniteId));
            }

            // Récupère l'entité TypeUnite à supprimer
            var typeUnite = typeUniteRepository.findById(typeUniteId).orElseThrow();

            // Supprime la référence au parent s'il existe
            if (typeUnite.getParent() != null) {
                typeUnite.setParent(null);
            }

            // Supprime l'entité TypeUnite
            typeUniteRepository.deleteById(typeUniteId);

        } catch (IllegalArgumentException ex) {
            throw new RuntimeException(String.format("Impossible de trouver le répertoire avec id %d", typeUniteId));
        }
    }


    @Override
    public List<TypeUniteDTO> readParentsOnly() {
        var allTypeUnites = typeUniteRepository.findAll();
        var typeUnitesWithChildren = new ArrayList<TypeUniteEntity>();
        allTypeUnites.forEach(parent -> {
            typeUnitesWithChildren.add(parent);
            var children = allTypeUnites.stream()
                    .filter(child -> Objects.nonNull(child.getParent()) && child.getParent().getId().equals(parent.getId()))
                    .collect(Collectors.toList());
            typeUnitesWithChildren.addAll(children);
        });

        return typeUniterMapper.parse(typeUnitesWithChildren);
    }

    @Override
    public List<TypeUniteDTO> readAll() {
        var typeUnites = typeUniteRepository.findAll()
                .stream()
                .collect(Collectors.toList());

        return typeUniterMapper.parse(typeUnites);
    }


}
