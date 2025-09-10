
// Arc Fault Circuit Interrupter (AFCI) Algorithm
// Sampling Rate: 20-40 kS/s per phase
// Detection Time: <50ms

struct AFCIConfig {
    float spectral_threshold_2_100kHz;    // 2-100 kHz band energy threshold
    float crest_factor_threshold;         // Peak/RMS ratio threshold (>2.0)
    float burst_detection_window;         // Time window for intermittent detection (ms)
    int ml_model_confidence_threshold;    // ML model confidence level (0-100%)
};

struct AFCIState {
    float hf_energy_buffer[HF_BUFFER_SIZE];
    float crest_factor_buffer[CF_BUFFER_SIZE];
    int burst_counter;
    int ml_prediction;
    bool arc_detected;
    uint32_t detection_timestamp;
};

bool afci_detect(float* current_samples, int num_samples, AFCIConfig* cfg, AFCIState* state) {
    // 1. High-frequency spectral analysis (2-100 kHz)
    float hf_energy = 0;
    for (int i = 0; i < num_samples; i++) {
        // Apply bandpass filter 2-100 kHz
        float filtered = bandpass_filter_2_100khz(current_samples[i]);
        hf_energy += filtered * filtered;
    }
    hf_energy = sqrt(hf_energy / num_samples);

    // 2. Crest factor calculation
    float peak = find_peak_value(current_samples, num_samples);
    float rms = calculate_rms(current_samples, num_samples);
    float crest_factor = (rms > 0.1) ? peak / rms : 1.0;

    // 3. Intermittent burst detection
    if (hf_energy > cfg->spectral_threshold_2_100kHz) {
        state->burst_counter++;
    } else {
        state->burst_counter = max(0, state->burst_counter - 1);
    }

    // 4. ML model prediction (CNN or Random Forest)
    float features[8] = {
        hf_energy,
        crest_factor,
        calculate_kurtosis(current_samples, num_samples),
        calculate_spectral_entropy(current_samples, num_samples),
        detect_half_cycle_asymmetry(current_samples, num_samples),
        measure_current_derivative(current_samples, num_samples),
        state->burst_counter / 10.0,  // Normalized burst count
        calculate_zero_crossing_rate(current_samples, num_samples)
    };

    state->ml_prediction = ml_arc_classifier(features);

    // 5. Decision fusion
    bool spectral_detect = (hf_energy > cfg->spectral_threshold_2_100kHz);
    bool crest_detect = (crest_factor > cfg->crest_factor_threshold);
    bool burst_detect = (state->burst_counter > 5);
    bool ml_detect = (state->ml_prediction > cfg->ml_model_confidence_threshold);

    // Arc detected if at least 2 of 4 conditions are true
    int detection_count = spectral_detect + crest_detect + burst_detect + ml_detect;
    state->arc_detected = (detection_count >= 2);

    if (state->arc_detected) {
        state->detection_timestamp = get_timestamp_us();
        log_arc_fault_event(hf_energy, crest_factor, state->ml_prediction);
    }

    return state->arc_detected;
}
