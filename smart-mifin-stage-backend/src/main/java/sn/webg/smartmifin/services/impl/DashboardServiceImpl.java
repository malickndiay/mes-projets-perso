package sn.webg.smartmifin.services.impl;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import sn.webg.smartmifin.models.dashboard.*;
import sn.webg.smartmifin.services.DashboardService;

@Service
@Transactional(readOnly = true)
@RequiredArgsConstructor
@Slf4j
public class DashboardServiceImpl implements DashboardService {

    @Override
    public DashboardStatsDTO getStats() {
        return null;
    }

}
