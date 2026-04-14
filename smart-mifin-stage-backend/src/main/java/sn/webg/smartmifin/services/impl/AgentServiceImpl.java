package sn.webg.smartmifin.services.impl;

import com.khoutech.openexcel.services.WorkbookService;
import com.querydsl.core.BooleanBuilder;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.apache.commons.io.FilenameUtils;
import org.apache.commons.lang.StringUtils;
import org.springframework.data.domain.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;
import sn.webg.smartmifin.annotations.FilterAgent;
import sn.webg.smartmifin.annotations.FilterData;
import sn.webg.smartmifin.annotations.Journal;
import sn.webg.smartmifin.entities.*;
import sn.webg.smartmifin.entities.enums.*;
import sn.webg.smartmifin.exceptions.ResourceAlreadyExistException;
import sn.webg.smartmifin.exceptions.ResourceNotFoundException;
import sn.webg.smartmifin.mappers.AgentMapper;
import sn.webg.smartmifin.models.AgentDTO;
import sn.webg.smartmifin.models.DownloadFile;
import sn.webg.smartmifin.models.responses.AgentByUniteDTO;
import sn.webg.smartmifin.properties.DocumentProperties;
import sn.webg.smartmifin.repositories.*;
import sn.webg.smartmifin.services.AgentService;
import sn.webg.smartmifin.services.DataStorageService;
import sn.webg.smartmifin.services.utils.DownloadFileUtils;
import sn.webg.smartmifin.tools.ActionType;

import javax.persistence.EntityNotFoundException;
import java.io.FileNotFoundException;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.security.InvalidParameterException;
import java.text.MessageFormat;
import java.util.*;
import java.util.stream.Collectors;

@Service
@Transactional
@RequiredArgsConstructor
@Slf4j
public class AgentServiceImpl implements AgentService {
    private final AgentRepository agentRepository;
    private final AgentMapper agentMapper;
    private final WorkbookService workbookService;
    private final LabelRepository labelRepository;

    private final OrganigrammeRepository organigrammeRepository;

    static final String INVALID_EXTENSION_MESSAGE = "File: {0} does not match expected extension: {1}";

    static final String DOCUMENT_ROOT_DIRECTORY = "documents";

    static final String DOCUMENT = "agent-";
    static final String EXIST_DEJA = " existe déjà ";

    final DocumentProperties documentProperties;

    final DataStorageService dataStorageService;


    private final String AGENT_IDENTIFIER_NOT_FOUND_MESSAGE = "Invalide id agent: {}";
    private static final String PROFILE_PHOTO_DIRECTORY = "photo-profil";

    private final UserRepository userRepository;

    private static final String AVANCEMENT_NOT_FOUND = "Avancement n'existe pas";

    @Override
    @Journal(actionType = ActionType.CREATE_AGENT)
    public AgentDTO create(AgentDTO agent) {
        try {
            if (StringUtils.isNotEmpty(agent.getEmail())) {
                var email = isExisteEmail(agent.getId(), agent.getEmail());
                if (email > 0) {
                    throw new ResourceAlreadyExistException("ce addresse email " + agent.getEmail() + EXIST_DEJA);
                }
            }
            if (StringUtils.isNotEmpty(agent.getTelephone())) {
                var tel = isExisteTelephone(agent.getId(), agent.getTelephone());
                if (tel > 0) {
                    throw new ResourceAlreadyExistException("ce telephone " + agent.getTelephone() + EXIST_DEJA);
                }
            }
            var agentToSave = agentMapper.asEntity(agent);

            agentToSave.setPosition(true);

            var savedAgent = agentRepository.save(agentToSave);
            log.info("agent successfully added {}", agent.toString());

            return agentMapper.asDto(savedAgent);
        } catch (Exception ex) {
            log.info("CREATE_EXCEPTION: {}", ex);
            return null;
        }
    }

    @Override
    @Journal(actionType = ActionType.UPDATE_AGENT)
    public AgentDTO update(AgentDTO agentDTO) {
        var agent = agentMapper.asEntity(agentDTO);

        var agentExisted = agentRepository.findById(agentDTO.getId()).orElseThrow(() -> new ResourceNotFoundException("Agent", agentDTO.getId()));

        var email = isExisteEmail(agent.getId(), agent.getEmail());
        if (email > 0) {
            throw new ResourceAlreadyExistException("ce addresse email " + agent.getEmail() + EXIST_DEJA);
        }
        var tel = isExisteTelephone(agent.getId(), agent.getTelephone());
        if (tel > 0) {
            throw new ResourceAlreadyExistException("ce telephone " + agent.getTelephone() + EXIST_DEJA);
        }

        agent.setSrc(agentExisted.getSrc());
        var updatedAgent = agentMapper.asDto(agentRepository.save(agent));
        log.info("agent successfully updated {} ", updatedAgent.getId());

        return null;
    }

    @Override
    @FilterData
    @Journal(actionType = ActionType.READ_AGENT)
    public AgentDTO read(Long agentId, @FilterAgent List<Long> agentIds) {

        var agent = agentRepository.findById(agentId).orElseThrow(() -> new ResourceNotFoundException("Agent", agentId));

        if (Objects.nonNull(agentIds) && agentIds.size() > 0) {
            if (isNotPresent(agentIds, agentId)) {
                throw new ResourceNotFoundException("Votre profil n' est pas autorisé de consulter les informations de cet agent ", agentId);
            }
        }

        log.info("reading agent id {}", agentId);

        return agentMapper.asDto(agent);
    }

//    @Override
//    @FilterData
//    @Journal(actionType = ActionType.READ_AGENT_MATRICULE)
//    public AgentDTO readByMatricule(String matricule, @FilterAgent List<Long> agentIds) {
//        var agent = agentRepository.findByMatricule(matricule).orElseThrow(() -> new IllegalArgumentException("Aucun agent trouvé avec ce matricule : " + matricule));
//
//        if (Objects.nonNull(agentIds) && agentIds.size() > 0) {
//            if (isNotPresent(agentIds, agent.getId())) {
//                throw new ResourceNotFoundException("Vous n’êtes pas autorisé à accéder aux informations de cet agent.", matricule);
//            }
//        }
//        log.info("reading agent by matricule {}", matricule);
//        return agentMapper.asDto(agent);
//    }

    @Override
    @Journal(actionType = ActionType.DELETE_AGENT)
    public void delete(Long agentId) {
        try {
            agentRepository.deleteById(agentId);
            log.info("The agent id {} is deleted", agentId);
        } catch (IllegalArgumentException ex) {
            log.info("The given id to delete must not be null");
        }
    }

    @Override
    @FilterData
    @Journal(actionType = ActionType.READ_AGENT)
    public Page<AgentDTO> readAll(Map<String, String> searchParams, Pageable pageable, @FilterAgent List<Long> agentIds) {
        var booleanBuilder = new BooleanBuilder();
        filterAutorizedAgent(booleanBuilder, agentIds);
        buildSearch(searchParams, booleanBuilder);
        var sort = Sort.by(Sort.Order.asc("prenom"), Sort.Order.asc("nom"));
        var pageRequest = PageRequest.of(pageable.getPageNumber(), pageable.getPageSize(), sort);
        return agentRepository.findAll(booleanBuilder, pageRequest).map(agentMapper::asDto);
    }

//    @Override
//    @Journal(actionType = ActionType.IMPORT_AGENT)
//    public void importAgent(MultipartFile file) {
//        try (Workbook workbook = workbookService.findWorkBook(file.getInputStream(), ExcelContentType.fromContentType(file.getContentType()))) {
//            Sheet sheet = workbook.getSheetAt(0);
//            ExcelBean<AgentExcelDTO> agentExcelDTOExcelBean = new ExcelBeanBuilder<>(sheet, AgentExcelDTO.class).skipLines(0).build();
//
//            List<AgentExcelDTO> agentExcelDTOS = agentExcelDTOExcelBean.parse();
//            agentExcelDTOS.forEach(agentDto -> {
//                var matricule = isExisteMatricule(null, agentDto.getMatricule());
//                if (matricule > 0) {
//                    throw new ResourceAlreadyExistException("un agent de matricule " + agentDto.getMatricule() + EXIST_DEJA);
//                }
//
//                var agentEntity = agentMapper.asEntity(agentDto);
////                agentEntity.setTypeAgent(TypeAgent.DOUANIER);
//                var saved = agentRepository.save(agentEntity);
//            });
//
//            log.trace("importActor end ok - projects: {}", agentExcelDTOS);
//        } catch (IOException e) {
//            log.info("Exceptions handle import file =============== {0}", e);
//            throw new InvalidParameterException(MessageFormat.format("Exceptions handle import file ", "Banner", "idexists"));
//        }
//    }

    @Override
    public DownloadFile readFile(Long id) {
        try {
            // Vérifier si l'ID est valide
            if (id == null) {
                throw new IllegalArgumentException("L'ID de l'agent ne peut pas être nul.");
            }

            // Lire les informations de l'agent
            AgentDTO agent = read(id, null);
            if (agent == null) {
                throw new ResourceNotFoundException("L'agent avec l'ID " + id + " n'existe pas.");
            }

            // Générer le fichier à télécharger
            String src = agent.getSrc();
            if (src == null || src.isEmpty()) {
                throw new FileNotFoundException("Aucun fichier source trouvé pour l'agent  " + agent.getPrenom() + " " + agent.getNom() + ".");
            }

            DownloadFile downloadFile = DownloadFileUtils.generateDownloadFile(src);

            log.info("readPhotoProfil end ok - agentId: {}", id);
            log.trace("readPhotoProfil end ok - downloadFile: {}", downloadFile);

            return downloadFile;
        } catch (IllegalArgumentException | ResourceNotFoundException e) {
            log.error("Erreur dans readFile : {}", e.getMessage());
            throw e; // Relancer l'exception pour qu'elle soit gérée en amont
        } catch (FileNotFoundException e) {
            log.error("Fichier introuvable pour l'agent ID {} : {}", id, e.getMessage());
            throw new RuntimeException("Erreur lors de la lecture du fichier source.Photo de profil introuvable", e);
        } catch (Exception e) {
            log.error("Erreur inattendue dans readFile pour l'agent ID {} : {}", id, e.getMessage(), e);
            throw new RuntimeException("Une erreur inattendue est survenue lors de la lecture du fichier.", e);
        }
    }

    @Override
    public AgentDTO addFile(Long id, MultipartFile file) {

        /* Checking file extension */
        if (documentProperties.getAcceptFileExtensions().contains(FilenameUtils.getExtension(file.getOriginalFilename()))) {

            try (var fileInputStream = file.getInputStream()) {

                AgentEntity agent = agentRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException(MessageFormat.format(AGENT_IDENTIFIER_NOT_FOUND_MESSAGE, id)));


                /* Storing  file document */
                agent.setSrc(dataStorageService.storeFile(DOCUMENT_ROOT_DIRECTORY, DOCUMENT + agent.getId(), FilenameUtils.getExtension(file.getOriginalFilename()), fileInputStream));

                AgentDTO agentUpdated = agentMapper.asDto(agentRepository.save(agent));

                log.info("addFile end ok - agentId: {}", agent.getId());
                log.trace("addFile end ok - agent: {}", agentUpdated);

                return agentUpdated;

            } catch (IOException e) {
                log.error(MessageFormat.format("An error occurred with file: {0}", file.getOriginalFilename()), e);
                throw new ResourceNotFoundException(MessageFormat.format(AGENT_IDENTIFIER_NOT_FOUND_MESSAGE, id));
            }

        } else {
            throw new InvalidParameterException(MessageFormat.format(INVALID_EXTENSION_MESSAGE, file.getOriginalFilename(), documentProperties.getAcceptFileExtensions()));
        }
    }

    @Override
    @FilterData
    public List<AgentDTO> getAgentNotInUsers(@FilterAgent List<Long> agentIds) {
        var builder = new BooleanBuilder();
        filterAutorizedAgent(builder, agentIds);
        PageRequest pageRequest = PageRequest.of(0, 100000000);
        var users = userRepository.findAll();
        var agents = agentRepository.findAll(builder, pageRequest).stream().filter(agent -> (users.stream().noneMatch(user -> agent.getId().equals(user.getAgent().getId())))).map(agentMapper::asDto).collect(Collectors.toList());
        return agents;
    }

    private void buildSearch(Map<String, String> searchParams, BooleanBuilder booleanBuilder) {
        if (Objects.nonNull(searchParams)) {
            var qEntity = QAgentEntity.agentEntity;
            if (searchParams.containsKey("fonctionId"))
                booleanBuilder.and(qEntity.fonction.id.eq(Long.valueOf(searchParams.get("fonctionId"))));
            if (searchParams.containsKey("matricule"))
                booleanBuilder.and(qEntity.matricule.containsIgnoreCase(searchParams.get("matricule")));
            if (searchParams.containsKey("email"))
                booleanBuilder.and(qEntity.email.containsIgnoreCase(searchParams.get("email")));
            if (searchParams.containsKey("lieuNaissance"))
                booleanBuilder.and(qEntity.lieuNaissance.containsIgnoreCase(searchParams.get("lieuNaissance")));
            if (searchParams.containsKey("lieuNaissance"))
                booleanBuilder.and(qEntity.lieuNaissance.containsIgnoreCase(searchParams.get("lieuNaissance")));
            if (searchParams.containsKey("nom"))
                booleanBuilder.and(qEntity.nom.containsIgnoreCase(searchParams.get("nom")));
            if (searchParams.containsKey("prenom"))
                booleanBuilder.and(qEntity.prenom.containsIgnoreCase(searchParams.get("prenom")));
            if (searchParams.containsKey("telephone"))
                booleanBuilder.and(qEntity.telephone.containsIgnoreCase(searchParams.get("telephone")));
            if (searchParams.containsKey("situationMatrimoniale")) {
                log.info("situationMatrimoniale: {}", searchParams.get("situationMatrimoniale"));
                SituationMatrimoniale situationValue = null;

                if (searchParams.get("situationMatrimoniale").equals("INCONNU")) {
                    booleanBuilder.and(qEntity.situationMatrimoniale.isNull());
                } else {
                    situationValue = SituationMatrimoniale.valueOf(searchParams.get("situationMatrimoniale"));
                    booleanBuilder.and(qEntity.situationMatrimoniale.eq(situationValue));
                }
            }
            if (searchParams.containsKey("searchTerm")) {
                String searchTerm = searchParams.get("searchTerm").toLowerCase();
                booleanBuilder.and(qEntity.matricule.toLowerCase().contains(searchTerm).or(qEntity.nom.toLowerCase().contains(searchTerm)).or(qEntity.prenom.toLowerCase().contains(searchTerm)).or(qEntity.unite.name.toLowerCase().contains(searchTerm)).or(qEntity.fonction.libelle.toLowerCase().contains(searchTerm)));
            }
            if (searchParams.containsKey("uniteId")) {
                if (searchParams.containsKey("allagents") && Boolean.TRUE.equals(Boolean.valueOf(searchParams.get("allagents")))) {
                    var unite = organigrammeRepository.findById(Long.valueOf(searchParams.get("uniteId"))).orElseThrow();
                    var subs = organigrammeRepository.findUniteIds(Long.valueOf(searchParams.get("uniteId")));
                    subs.add(unite.getId());
                    var subUniteIds = subs;
                    var niveau = unite.getNiveau() + 1;
                    var last = organigrammeRepository.findMaxNiveau();

                    while (niveau <= last) {
                        subs = organigrammeRepository.findUniteRatacheesIds(subs);
                        subUniteIds.addAll(subs);
                        niveau++;
                    }
                    booleanBuilder.and(qEntity.unite.id.in(subUniteIds));
                } else {
                    booleanBuilder.and(qEntity.unite.id.eq(Long.valueOf(searchParams.get("uniteId"))));
                }
            }

            if (searchParams.containsKey("typeUniteId"))
                booleanBuilder.and(qEntity.unite.typeUnite.id.eq(Long.valueOf(searchParams.get("typeUniteId"))));
            if (searchParams.containsKey("uniteLibelle"))
                booleanBuilder.and(qEntity.unite.name.containsIgnoreCase(searchParams.get("uniteLibelle")));
            if (searchParams.containsKey("typeAgent"))
                booleanBuilder.and(qEntity.typeAgent.id.eq(Long.valueOf(searchParams.get("typeAgent"))));
            if (searchParams.containsKey("sexe"))
                booleanBuilder.and(qEntity.sexe.eq(SexType.valueOf(searchParams.get("sexe"))));
            if (searchParams.containsKey("position") && Boolean.FALSE.equals(Boolean.valueOf(searchParams.get("position"))))
                booleanBuilder.and(qEntity.position.isFalse());
            else if (searchParams.containsKey("position") && Boolean.TRUE.equals(Boolean.valueOf(searchParams.get("position"))))
                booleanBuilder.and(qEntity.position.isTrue());
            }

    }

    Long isExisteMatricule(Long agentId, String matricule) {
        var booleanBuilder = new BooleanBuilder();
        var qEntity = QAgentEntity.agentEntity;
        if (Objects.nonNull(matricule)) {
            booleanBuilder.and(qEntity.matricule.eq(matricule));
        }
        if (Objects.nonNull(agentId)) {
            booleanBuilder.and(qEntity.id.ne(agentId));
        }
        return agentRepository.count(booleanBuilder);
    }

    Long isExisteEmail(Long agentId, String email) {
        var booleanBuilder = new BooleanBuilder();
        var qEntity = QAgentEntity.agentEntity;
        if (Objects.nonNull(email)) {
            booleanBuilder.and(qEntity.email.eq(email));
        } else {
            return 0L;
        }
        if (Objects.nonNull(agentId)) {
            booleanBuilder.and(qEntity.id.ne(agentId));
        }
        return agentRepository.count(booleanBuilder);
    }

    Long isExisteTelephone(Long agentId, String telephone) {
        var booleanBuilder = new BooleanBuilder();
        var qEntity = QAgentEntity.agentEntity;
        if (Objects.nonNull(telephone)) {
            booleanBuilder.and(qEntity.telephone.eq(telephone));
        } else {
            return 0L;
        }
        if (Objects.nonNull(agentId)) {
            booleanBuilder.and(qEntity.id.ne(agentId));
        }
        return agentRepository.count(booleanBuilder);
    }

    public void filterAutorizedAgent(BooleanBuilder booleanBuilder, List<Long> agentIds) {
        if (Objects.nonNull(agentIds) && agentIds.size() > 0) {
            booleanBuilder.and(QAgentEntity.agentEntity.id.in(agentIds));
        }
    }

    public boolean isNotPresent(List<Long> agentIds, Long agentId) {
        return agentIds.stream().noneMatch(autorizedAgentId -> agentId.equals(autorizedAgentId));
    }

    @Override
    @Journal(actionType = ActionType.DELETE_PROFILPHOTO_AGENT)
    public void deletePhotoProfil(Long id) {
        if (id == null) {
            log.error("The given id to delete must not be null");
            throw new IllegalArgumentException("L'ID de l'agent ne doit pas être nul");
        }

        AgentEntity agentEntity = agentRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Agent not found with id: " + id));

        String photoPath = agentEntity.getSrc();

        if (photoPath == null || photoPath.isEmpty()) {
            log.warn("Pas de photo de profil à supprimer pour l'agent: {}", agentEntity.getPrenom());
            return; // Rien à supprimer
        }

        try {
            deleteFile(photoPath);
            agentEntity.setSrc(null);
            log.info("Photo de profil supprimée avec succès: {}", photoPath);
        } catch (IOException e) {
            log.error("Échec de la suppression de la photo de profil au chemin suivant: {}", photoPath, e);
            throw new RuntimeException("Échec de la suppression de la photo de profil au chemin : " + photoPath, e);
        }
    }

    /**
     * Supprime un fichier si le chemin est valide.
     *
     * @param path Chemin du fichier à supprimer.
     * @throws IOException En cas d'erreur lors de la suppression.
     */
    @Journal(actionType = ActionType.DELETE_PROFILPHOTO_AGENT)
    private void deleteFile(String path) throws IOException {
        Path filePath = Paths.get(path);
        if (Files.exists(filePath)) {
            Files.delete(filePath);
        } else {
            log.warn("File does not exist: {}", path);
        }
    }


    @Override
    @Journal(actionType = ActionType.UPDATE_PROFILPHOTO_AGENT)
    public AgentDTO updateProfilePhoto(Long id, MultipartFile file) {
        try (var fileInputStream = file.getInputStream()) {

            // Récupérer l'agent existant à partir de l'id
            AgentEntity agentEntity = agentRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Agent not found with id: " + id));

            // Chemin de l'ancienne photo de profil
            String oldFilePath = agentEntity.getSrc();


            // Si une ancienne photo de profil existe, la supprimer avant d'enregistrer la nouvelle
            if (oldFilePath != null && !oldFilePath.isEmpty()) {
                try {
                    Path oldPath = Paths.get(oldFilePath);
                    Files.deleteIfExists(oldPath); // Utilisez deleteIfExists pour éviter les exceptions si le fichier n'existe pas
                    log.info("Old profile photo deleted: {}", oldFilePath);
                } catch (IOException e) {
                    log.error("Failed to delete old profile photo: {}", oldFilePath, e);
                    throw new RuntimeException("Impossible de supprimer l'ancienne photo de profil", e); // Vous pouvez ajuster l'exception selon vos besoins
                }
            }

            String newFilePath = dataStorageService.storeFile(PROFILE_PHOTO_DIRECTORY, "/photo-profil-" + agentEntity.getMatricule(), FilenameUtils.getExtension(file.getOriginalFilename()), fileInputStream);
            // Mettre à jour le chemin de la nouvelle photo dans l'entité agent
//            String newFilePath = "/uploads/photo-profil/photo-profil" + agentEntity.getMatricule() + "." + FilenameUtils.getExtension(file.getOriginalFilename());
            agentEntity.setSrc(newFilePath);
            // Sauvegarder les modifications dans la base de données
            AgentEntity updatedAgent = agentRepository.save(agentEntity);

            AgentDTO updatedAgentDTO = agentMapper.asDto(updatedAgent);

            log.trace("addProfilePhoto end ok - agent: {}", updatedAgentDTO);

            return updatedAgentDTO;

        } catch (IOException e) {
            log.error("An error occurred while uploading the profile photo: {}", file.getOriginalFilename(), e);
            throw new ResourceNotFoundException(MessageFormat.format("[Document] Not found Document {}", id));
        }
    }

    @Override
    @Journal(actionType = ActionType.READ_PROFILPHOTO_AGENT)
    public DownloadFile readImage(Long id) {

        AgentDTO agent = read(id, null);

        /* Getting downloadFile */

        return DownloadFileUtils.generateDownloadFile(agent.getSrc());
    }

    @Override
    public Page<AgentByUniteDTO> readAgentByUnite(Map<String, String> searchParams, Pageable pageable) {
        var qEntity = QAgentEntity.agentEntity;
        var booleanBuilder = new BooleanBuilder();
        AgentByUniteDTO uniteSelectionneeDTO = null;
        boolean showUniteSelectionnee = true;
        List<AgentByUniteDTO> result = new ArrayList<>();
        if (searchParams.containsKey("uniteId")) {
            Long uniteId = Long.valueOf(searchParams.get("uniteId"));
            var uniteSelectionnee = organigrammeRepository.findById(uniteId).orElseThrow(() -> new EntityNotFoundException("Unité non trouvée avec ID: " + uniteId));
            booleanBuilder.and(qEntity.unite.id.eq(uniteId));
            var subUniteIds = organigrammeRepository.findUniteIds(uniteId);
            subUniteIds.add(uniteId);
            var niveau = uniteSelectionnee.getNiveau() + 1;
            var last = organigrammeRepository.findMaxNiveau();

            while (niveau <= last) {
                var newSubUniteIds = organigrammeRepository.findUniteRatacheesIds(subUniteIds);
                subUniteIds.addAll(newSubUniteIds);
                niveau++;
            }
            booleanBuilder.and(qEntity.unite.id.in(subUniteIds));
            Page<AgentDTO> agentsPage = readAll(searchParams, PageRequest.of(0, Integer.MAX_VALUE), Collections.emptyList());
            Map<String, List<AgentDTO>> agentsGroupedByUnite = agentsPage.getContent().stream().collect(Collectors.groupingBy(agent -> agent.getUnite().getName()));
            List<AgentByUniteDTO> unsortedResult = new ArrayList<>();
            for (Map.Entry<String, List<AgentDTO>> entry : agentsGroupedByUnite.entrySet()) {
                String name = entry.getKey();
                List<AgentDTO> agents = entry.getValue();
                long totalAgents = agents.size();
                long niveauUnite = agents.get(0).getUnite().getNiveau();
                unsortedResult.add(new AgentByUniteDTO(name, agents, totalAgents, niveauUnite));
            }
            result = unsortedResult.stream().sorted(Comparator.comparingLong(AgentByUniteDTO::getNiveauUnite)).collect(Collectors.toList());
            if (searchParams.containsKey("searchTerm")) {
                String filter = searchParams.get("searchTerm");
                if (!uniteSelectionnee.getName().toLowerCase().contains(filter.toLowerCase())) {
                    showUniteSelectionnee = false;
                }
            }

            if (showUniteSelectionnee) {
                boolean uniteExists = result.stream().anyMatch(dto -> dto.getName().equals(uniteSelectionnee.getName()));
                if (!uniteExists) {
                    List<AgentDTO> agentsUniteSelectionnee = agentsGroupedByUnite.get(uniteSelectionnee.getName());
                    long totalAgentsSelectionnee = agentsUniteSelectionnee != null ? agentsUniteSelectionnee.size() : 0;
                    uniteSelectionneeDTO = new AgentByUniteDTO(uniteSelectionnee.getName(), agentsUniteSelectionnee, totalAgentsSelectionnee, uniteSelectionnee.getNiveau());
                    result.add(0, uniteSelectionneeDTO);
                }
            }
        }
        int start = (int) pageable.getOffset();
        int end = Math.min((start + pageable.getPageSize()), result.size());
        List<AgentByUniteDTO> pagedList = result.subList(start, end);
        return new PageImpl<>(pagedList, pageable, result.size());
    }


    @Override
    @Journal(actionType = ActionType.UPDATE_AGENT)
    public AgentDTO updateAgentContact(Long agentId, String telephone, String email, String adresse) {
        var agent = agentRepository.findById(agentId)
                .orElseThrow(() -> new ResourceNotFoundException("Agent", agentId));
        // Vérifier l'unicité du téléphone
        if (telephone != null && !telephone.equals(agent.getTelephone())) {
            var tel = isExisteTelephone(agentId, telephone);
            if (tel > 0) {
                throw new ResourceAlreadyExistException("Ce téléphone " + telephone + " existe déjà");
            }
            agent.setTelephone(telephone);
        }
        // Vérifier l'unicité de l'email
        if (email != null && !email.equals(agent.getEmail())) {
            var emailCount = isExisteEmail(agentId, email);
            if (emailCount > 0) {
                throw new ResourceAlreadyExistException("Cet email " + email + " existe déjà");
            }
            agent.setEmail(email);
        }
        // Mettre à jour l'adresse (pas de vérification d'unicité nécessaire)
        if (adresse != null) {
            agent.setAdresse(adresse);
        }
        var updatedAgent = agentRepository.save(agent);
        log.info("Agent contact information successfully updated for id {}", agentId);
        return agentMapper.asDto(updatedAgent);
    }

    @Override
    public AgentDTO viewBoutonPermission(Long agentId) {
        var agent = agentRepository.findById(agentId)
                .orElseThrow(() -> new ResourceNotFoundException("Agent not found with ID: ", agentId));
        return agentMapper.asDto(agent);
    }


}
