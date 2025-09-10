
// Protection System State Machine
// States: IDLE -> MONITOR -> ALARM -> TRIP -> RECLOSE -> LOCKOUT

typedef enum {
    PROT_STATE_IDLE,
    PROT_STATE_MONITOR,
    PROT_STATE_ALARM,
    PROT_STATE_TRIP,
    PROT_STATE_RECLOSE,
    PROT_STATE_LOCKOUT,
    PROT_STATE_SERVICE
} protection_state_t;

struct ProtectionStateMachine {
    protection_state_t current_state;
    protection_state_t previous_state;
    uint32_t state_entry_time;
    uint32_t fault_detection_time;
    int reclose_attempt_count;
    int max_reclose_attempts;
    bool crew_safety_lock;
    bool manual_trip_command;
    bool manual_close_command;
};

void protection_state_machine(ProtectionStateMachine* psm, bool fault_detected, 
                             bool circuit_healthy, bool reclose_successful) {

    uint32_t current_time = get_timestamp_ms();
    uint32_t time_in_state = current_time - psm->state_entry_time;

    switch (psm->current_state) {
        case PROT_STATE_IDLE:
            if (circuit_breaker_closed() && !psm->crew_safety_lock) {
                transition_to_state(psm, PROT_STATE_MONITOR);
            }
            break;

        case PROT_STATE_MONITOR:
            if (fault_detected || psm->manual_trip_command) {
                psm->fault_detection_time = current_time;
                transition_to_state(psm, PROT_STATE_ALARM);
            }
            if (!circuit_breaker_closed()) {
                transition_to_state(psm, PROT_STATE_IDLE);
            }
            break;

        case PROT_STATE_ALARM:
            // Validate fault for 50-100ms to avoid nuisance trips
            if (time_in_state > 100) {
                if (fault_detected) {
                    // Send ZSI blocking signal to upstream devices
                    send_zsi_blocking_signal(true);
                    transition_to_state(psm, PROT_STATE_TRIP);
                } else {
                    // False alarm, return to monitoring
                    transition_to_state(psm, PROT_STATE_MONITOR);
                }
            }
            break;

        case PROT_STATE_TRIP:
            // Execute trip command
            execute_trip_command();
            log_protection_event(psm->fault_detection_time);

            // Check if auto-reclose is enabled and attempts remain
            if (auto_reclose_enabled() && 
                psm->reclose_attempt_count < psm->max_reclose_attempts &&
                !psm->crew_safety_lock) {
                transition_to_state(psm, PROT_STATE_RECLOSE);
            } else {
                transition_to_state(psm, PROT_STATE_LOCKOUT);
            }
            break;

        case PROT_STATE_RECLOSE:
            // Wait for dead time before attempting reclose
            if (time_in_state > get_reclose_dead_time()) {
                // Check for cold load pickup conditions
                if (cold_load_pickup_ready()) {
                    execute_close_command();
                    psm->reclose_attempt_count++;

                    // Wait to check if reclose was successful
                    if (time_in_state > (get_reclose_dead_time() + 1000)) {
                        if (reclose_successful && !fault_detected) {
                            // Successful reclose
                            psm->reclose_attempt_count = 0;
                            transition_to_state(psm, PROT_STATE_MONITOR);
                        } else {
                            // Reclose failed, try again or lockout
                            transition_to_state(psm, PROT_STATE_TRIP);
                        }
                    }
                }
            }
            break;

        case PROT_STATE_LOCKOUT:
            // Locked out after unsuccessful reclose attempts
            if (psm->manual_close_command && !psm->crew_safety_lock) {
                psm->reclose_attempt_count = 0;
                transition_to_state(psm, PROT_STATE_IDLE);
            }
            break;

        case PROT_STATE_SERVICE:
            // Manual service mode - protection disabled
            if (!service_mode_enabled()) {
                transition_to_state(psm, PROT_STATE_IDLE);
            }
            break;
    }

    // Clear ZSI blocking signal when leaving ALARM/TRIP states
    if (psm->previous_state == PROT_STATE_ALARM || 
        psm->previous_state == PROT_STATE_TRIP) {
        if (psm->current_state != PROT_STATE_ALARM && 
            psm->current_state != PROT_STATE_TRIP) {
            send_zsi_blocking_signal(false);
        }
    }
}

void transition_to_state(ProtectionStateMachine* psm, protection_state_t new_state) {
    psm->previous_state = psm->current_state;
    psm->current_state = new_state;
    psm->state_entry_time = get_timestamp_ms();

    // Log state transition
    log_state_transition(psm->previous_state, new_state);
}
