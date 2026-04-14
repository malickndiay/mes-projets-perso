package sn.webg.smartmifin.services;

import sn.webg.smartmifin.models.TypeUniteDTO;

import java.util.List;

public interface TypeUniteService {
    TypeUniteDTO create(TypeUniteDTO typeUniteDTO);
    TypeUniteDTO createChildrenTypeUnite(Long parentId, TypeUniteDTO childrenTypeUnite);
    TypeUniteDTO update(Long id, TypeUniteDTO typeUniteDTO);
    TypeUniteDTO read(Long typeUniteId);
    void delete(Long typeUniteId);
    List<TypeUniteDTO>readParentsOnly();
    List<TypeUniteDTO> readAll();
}
