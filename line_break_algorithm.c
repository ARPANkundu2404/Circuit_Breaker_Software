
// Line Break / Conductor Down Detection Algorithm
// Multi-method approach with decision fusion

struct LineBreakConfig {
    float neg_seq_ratio_threshold;        // I2/I1 ratio (typically 0.2)
    float impedance_step_threshold;       // ΔZ magnitude threshold
    float voltage_sag_threshold;          // Voltage drop threshold
    float tw_edge_threshold;              // Traveling wave edge detection
    int fusion_required_methods;          // Number of methods required (2 of 4)
};

struct LineBreakState {
    complex_t prev_impedance;
    float neg_seq_history[10];
    bool tw_edge_detected;
    float downstream_voltage;
    uint32_t detection_timestamp;
};

bool line_break_detect(float* i_abc, float* v_abc, LineBreakConfig* cfg, LineBreakState* state) {
    // 1. Negative sequence current analysis
    complex_t I_pos, I_neg, I_zero;
    calculate_symmetrical_components(i_abc, &I_pos, &I_neg, &I_zero);

    float i2_over_i1_ratio = 0;
    if (cabs(I_pos) > 0.1) {  // Avoid division by zero
        i2_over_i1_ratio = cabs(I_neg) / cabs(I_pos);
    }

    bool neg_seq_detect = (i2_over_i1_ratio > cfg->neg_seq_ratio_threshold);

    // 2. Impedance step detection using V/I phasors
    complex_t current_impedance = calculate_impedance(v_abc, i_abc);
    float impedance_change = cabs(current_impedance - state->prev_impedance);
    bool impedance_detect = (impedance_change > cfg->impedance_step_threshold);
    state->prev_impedance = current_impedance;

    // 3. Traveling wave edge detection (if available)
    float current_derivative = calculate_time_derivative(i_abc);
    bool tw_detect = (fabs(current_derivative) > cfg->tw_edge_threshold);

    // 4. Voltage sag with open conductor signature
    float v_rms_avg = (calculate_rms(v_abc, 3, 0) + 
                       calculate_rms(v_abc, 3, 1) + 
                       calculate_rms(v_abc, 3, 2)) / 3.0;

    bool voltage_sag_detect = (v_rms_avg < cfg->voltage_sag_threshold);

    // 5. Decision fusion (require at least 2 methods to agree)
    int detection_count = neg_seq_detect + impedance_detect + tw_detect + voltage_sag_detect;
    bool line_break_detected = (detection_count >= cfg->fusion_required_methods);

    if (line_break_detected) {
        state->detection_timestamp = get_timestamp_us();
        log_line_break_event(i2_over_i1_ratio, impedance_change, v_rms_avg);
    }

    return line_break_detected;
}
