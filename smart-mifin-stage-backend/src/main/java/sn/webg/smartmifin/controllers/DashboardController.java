package sn.webg.smartmifin.controllers;

import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import sn.webg.smartmifin.models.dashboard.DashboardStatsDTO;
import sn.webg.smartmifin.models.Response;
import sn.webg.smartmifin.services.DashboardService;

@RestController
@RequestMapping("/dashboard")
@Tag(name = "dashboard-controller", description = "dashboard controller")
@RequiredArgsConstructor
public class DashboardController {

    private final DashboardService dashboardService;

    @GetMapping("/stats")
    public ResponseEntity<Response<DashboardStatsDTO>> getStats() {
        return ResponseEntity.ok(
                Response.<DashboardStatsDTO>ok().setPayload(dashboardService.getStats())
        );
    }
}
