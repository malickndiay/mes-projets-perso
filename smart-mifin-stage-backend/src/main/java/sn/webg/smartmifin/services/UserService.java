package sn.webg.smartmifin.services;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.web.bind.annotation.RequestParam;
import sn.webg.smartmifin.models.UpdatePasswordDTO;
import sn.webg.smartmifin.models.UserDTO;

import java.util.List;
import java.util.Map;

public interface UserService {
    UserDTO createUser(UserDTO userDTO);
    UserDTO updateUser(UserDTO userDTO);
    UserDTO readUser(Long id);
    UserDTO readUserByLogin(String login);
    void deleteUser(Long id);
    Page<UserDTO> readAllUsers(@RequestParam Map<String,String> searchParams, Pageable pageable, List<Long> agentIds);
    void activeOrDesactiveUser(Long userId);
    void updatePassWordUser(UpdatePasswordDTO user);
    void updateAgentPasswordById(Long agentId, UpdatePasswordDTO user);
}
