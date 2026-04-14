package sn.webg.smartmifin.services.impl;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import sn.webg.smartmifin.annotations.Journal;
import sn.webg.smartmifin.mappers.JournalMapper;
import sn.webg.smartmifin.models.JournalDTO;
import sn.webg.smartmifin.repositories.JournalRepository;
import sn.webg.smartmifin.services.JournalService;
import sn.webg.smartmifin.tools.ActionType;

import java.time.LocalDateTime;


@Service
@Transactional
@RequiredArgsConstructor
@Slf4j
public class JournalServiceImpl implements JournalService {

    private final JournalRepository journalRepository;

    private final JournalMapper journalMapper;


    @Override
    @Journal(actionType = ActionType.READ_LOG)
    public Page<JournalDTO> readAll(Pageable pageable, String user, String login, String actionType, LocalDateTime creationDate, String critere, LocalDateTime endDate) {
        var pageableshort = PageRequest.of(pageable.getPageNumber(),pageable.getPageSize(), Sort.by("creationDate").descending());
        var journals = journalRepository.readAllByFilters(pageableshort, user, login, actionType, creationDate, critere, endDate)
                .map(journalMapper::asDto);
        log.trace("list journal get ok {}", journals);
        return journals;

    }

}
