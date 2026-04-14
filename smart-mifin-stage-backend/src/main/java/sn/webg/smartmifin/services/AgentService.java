package sn.webg.smartmifin.services;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import sn.webg.smartmifin.models.AgentDTO;
import sn.webg.smartmifin.models.DownloadFile;
import sn.webg.smartmifin.models.responses.AgentByUniteDTO;

import java.io.IOException;
import java.util.List;
import java.util.Map;

@Service
public interface AgentService {
    AgentDTO create(AgentDTO agent);

    AgentDTO update(AgentDTO agentDTO);

    AgentDTO read(Long agentId, List<Long> agentIds);

//    AgentDTO readByMatricule(String matricule, List<Long> agentIds);

    void delete(Long agentId);

    void deletePhotoProfil(Long agentId);

    DownloadFile readFile(Long id);

    Page<AgentDTO> readAll(Map<String, String> searchParams, Pageable pageable, List<Long> agentIds);

//    void importAgent(MultipartFile file);

    List<AgentDTO> getAgentNotInUsers(List<Long> agentIds);

    AgentDTO addFile(Long id, MultipartFile file) throws IOException;

    AgentDTO updateProfilePhoto(Long id, MultipartFile file);

    DownloadFile readImage(Long id);

    Page<AgentByUniteDTO> readAgentByUnite(Map<String, String> searchParams, Pageable pageable);

    AgentDTO updateAgentContact(Long agentId, String telephone, String email, String adresse);

    AgentDTO viewBoutonPermission(Long agentId);
}
