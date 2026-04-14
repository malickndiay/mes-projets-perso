package sn.webg.smartmifin.services.impl;

import com.querydsl.core.BooleanBuilder;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import lombok.extern.slf4j.Slf4j;
import org.apache.commons.lang3.StringUtils;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.RequestParam;
import sn.webg.smartmifin.annotations.FilterAgent;
import sn.webg.smartmifin.annotations.FilterData;
import sn.webg.smartmifin.annotations.Journal;
import sn.webg.smartmifin.entities.QUserEntity;
import sn.webg.smartmifin.exceptions.PasswordException;
import sn.webg.smartmifin.exceptions.ResourceAlreadyExistException;
import sn.webg.smartmifin.exceptions.ResourceNotFoundException;
import sn.webg.smartmifin.mappers.UserMapper;
import sn.webg.smartmifin.models.UpdatePasswordDTO;
import sn.webg.smartmifin.models.UserDTO;
import sn.webg.smartmifin.repositories.UserRepository;
import sn.webg.smartmifin.services.UserService;
import sn.webg.smartmifin.tools.ActionType;

import java.text.MessageFormat;
import java.util.List;
import java.util.Map;
import java.util.Objects;


@Service
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE)
@Slf4j
public class UserServiceImpl implements UserService {

   private final UserRepository userRepository;
    private final UserMapper userMapper;

    private final PasswordEncoder passwordEncoder;

    private static final String USER_IDENTIFIER_NOT_FOUND_MESSAGE = "In valide id User: {0}";
    private static final String USER_DIPLICATE_LOGIN_MESSAGE = "Ce login existe déjà: {0}";
    private static final String NOT_MACTH_MESSAGE = "L'ancien mot de passe ne correspond pas !";


    @Override
    @Journal(actionType = ActionType.ADD_USER)
    public UserDTO createUser(UserDTO userDTO) {
        if(userRepository.findByLogin(userDTO.getLogin()).isPresent()) {
            throw new ResourceAlreadyExistException(MessageFormat.format(USER_DIPLICATE_LOGIN_MESSAGE, userDTO.getLogin()));
        }
        var userEntity = userMapper.asEntity(userDTO);
        userEntity.setPassword(passwordEncoder.encode(userDTO.getPassword()));
        var userCreated = userRepository.save(userEntity);
        log.info("create user ok id {}", userCreated.getId());
        log.trace("create user ok  {}", userCreated);
        return userMapper.asDto(userCreated);

    }

    @Override
    @Journal(actionType = ActionType.UPDATE_USER)
    public UserDTO updateUser(UserDTO userDTO) {
        if(!userRepository.existsById(userDTO.getId())){
            throw new ResourceNotFoundException(MessageFormat.format(USER_IDENTIFIER_NOT_FOUND_MESSAGE, userDTO.getId()));
        }
        var updatedUser = userRepository.save(userMapper.asEntity(userDTO));
        log.info("update user ok id {}", updatedUser.getId());
        log.trace("update user ok  {}", updatedUser);
        return userMapper.asDto(updatedUser);
    }

    @Override
    @Journal(actionType = ActionType.READ_USER)
    public UserDTO readUser(Long id) {
        var user = userRepository.findById(id)
                .map(userMapper::asDto)
                .orElseThrow(() -> new ResourceNotFoundException(MessageFormat.format(USER_IDENTIFIER_NOT_FOUND_MESSAGE, id)));
        log.info("read user end ok - Id: {}", id);
        log.trace("read user end ok - user: {}", user);
        return user;
    }

    @Override
    @Journal(actionType = ActionType.READ_USER)
    public UserDTO readUserByLogin(String login) {
        var user = userRepository.findByLogin(login)
                .map(userMapper::asDto)
                .orElseThrow(() -> new ResourceNotFoundException(MessageFormat.format(USER_IDENTIFIER_NOT_FOUND_MESSAGE, login)));
        log.info("read user end ok - Login: {}", login);
        log.trace("read user end ok - user: {}", user);
        return user;
    }

    @Override
    @Journal(actionType = ActionType.DELETE_USER)
    public void deleteUser(Long id) {
        if(!userRepository.existsById(id)){
            throw new ResourceNotFoundException(MessageFormat.format(USER_IDENTIFIER_NOT_FOUND_MESSAGE, id));
        }
        userRepository.deleteById(id);
        log.info("delete user ok id {}", id);

    }

    @Override
    @Journal(actionType = ActionType.READ_USER)
    @FilterData
    public Page<UserDTO> readAllUsers(@RequestParam Map<String,String> searchParams,
                                      Pageable pageable, @FilterAgent List<Long> agentIds) {
        var booleanBuilder = new BooleanBuilder();
        filterAutorized(booleanBuilder, agentIds);
        buildSearch(searchParams, booleanBuilder);
        var pageRequest = PageRequest.of(pageable.getPageNumber(), pageable.getPageSize(), Sort.by(Sort.Direction.DESC, "id"));
        var users = userRepository.findAll(booleanBuilder, pageRequest)
                .map(userMapper::asDto);
        log.trace("list user get ok {}", users);
        return users;
    }

    @Override
    public void activeOrDesactiveUser(Long userId) {
        var user = userRepository.findById(userId).orElseThrow(()-> new RuntimeException(String.format("User with id %d not found", userId)));
        user.setStatus(!user.getStatus());
        userRepository.save(user);
    }

    @Override
    public void updatePassWordUser(UpdatePasswordDTO user) {
        var userDTO = readUserByLogin(user.getLogin());
        var userEntity = userRepository.findById(userDTO.getId()).orElseThrow(()-> new RuntimeException(String.format("User with id %d not found", userDTO.getId())));
        if(StringUtils.isNotEmpty(user.getHoldPassword()) && !passwordEncoder.matches(user.getHoldPassword(), userEntity.getPassword())) {
            throw new PasswordException(MessageFormat.format(NOT_MACTH_MESSAGE,""));
        }
        userEntity.setPassword(passwordEncoder.encode(user.getPassword()));

        userRepository.save(userEntity);
    }

    private void buildSearch(Map<String, String> searchParams, BooleanBuilder booleanBuilder) {
        if (Objects.nonNull(searchParams)) {
            var qEntity = QUserEntity.userEntity;
            if (searchParams.containsKey("uniteId"))
                booleanBuilder.and(qEntity.agent.unite.id.eq(Long.valueOf(searchParams.get("uniteId"))));
            if (searchParams.containsKey("profileId")) {
                booleanBuilder.and(qEntity.profile.id.eq(Long.valueOf(searchParams.get("profileId"))));
            }
            if (searchParams.containsKey("agentId")) {
                booleanBuilder.and(qEntity.agent.id.eq(Long.valueOf(searchParams.get("agentId"))));
            }
            if (searchParams.containsKey("login")) {
                booleanBuilder.and(qEntity.login.containsIgnoreCase(searchParams.get("login")));
            }

        }

    }
    public void filterAutorized(BooleanBuilder booleanBuilder, List<Long> agentIds){
        if(Objects.nonNull(agentIds) && !agentIds.isEmpty()) {
            booleanBuilder.and(QUserEntity.userEntity.agent.id.in(agentIds));
        }
    }

    public void updateAgentPasswordById(Long agentId, UpdatePasswordDTO user) {
        var userEntity = userRepository.findByAgentId(agentId)
                .orElseThrow(() -> new RuntimeException(String.format("Agent with id %d not found", agentId)));
        user.setLogin(userEntity.getLogin());
        updatePassWordUser(user);
    }
}
