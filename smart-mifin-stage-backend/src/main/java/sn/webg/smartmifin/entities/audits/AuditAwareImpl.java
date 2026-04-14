package sn.webg.smartmifin.entities.audits;

import org.springframework.data.domain.AuditorAware;
import sn.webg.smartmifin.security.SecurityUtils;

import java.util.Optional;

/**
 * @author Saidou cissé
 * @created 23-04-2022 -14:08
 * @project siggi-backend
 */


//@Component
public class AuditAwareImpl implements AuditorAware<String> {

    @Override
    public Optional<String> getCurrentAuditor() {
        return SecurityUtils.getCurrentUserLogin();
    }
}
