package sn.webg.smartmifin.services;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import sn.webg.smartmifin.models.ProfileDTO;


public interface ProfileService {
    ProfileDTO create(ProfileDTO profileDTO);
    ProfileDTO update(ProfileDTO profileDTO);
    ProfileDTO read(Long profileId);
    void delete(Long profileId);
    Page<ProfileDTO> readAll(
            Pageable pageable,
            String code,
            String libelle
    );
}
