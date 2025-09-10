# Bill of Materials - Software-Based Protection System for LT Distribution

## Protection and Control Unit (Per Feeder)

### Sensing Components
| Component | Specification | Quantity | Unit Cost (USD) | Total (USD) |
|-----------|---------------|----------|-----------------|-------------|
| Current Transformer | 400/1A, Class 1, 5VA, 50Hz | 3 | $120 | $360 |
| Rogowski Coil (Backup) | 1000A max, 100mV/1000A, 24" | 1 | $500 | $500 |
| Voltage Transformer | 400V/110V, Class 3P, 30VA | 3 | $180 | $540 |
| Residual Current Toroid | 0-10A, 30mA threshold | 1 | $280 | $280 |
| HF Arc Fault Sensor | 2-100kHz BW, isolated | 1 | $350 | $350 |

### Signal Conditioning
| Component | Specification | Quantity | Unit Cost (USD) | Total (USD) |
|-----------|---------------|----------|-----------------|-------------|
| Anti-alias Filter | 8th order, fc=5kHz | 6 | $25 | $150 |
| Isolation Amplifier | ±10V, 3kV isolation | 6 | $45 | $270 |
| TVS Protection | 600W, 400V clamp | 12 | $8 | $96 |
| Burden Resistors | 1Ω, 5W, 0.1% | 6 | $12 | $72 |

### Digital Processing
| Component | Specification | Quantity | Unit Cost (USD) | Total (USD) |
|-----------|---------------|----------|-----------------|-------------|
| Main MCU | ARM Cortex-M7, 400MHz, FPU | 1 | $85 | $85 |
| ADC Module | 16-bit, 8ch, 100kS/s, isolated | 2 | $65 | $130 |
| FPGA (Optional) | For high-speed processing | 1 | $120 | $120 |
| External Memory | 1GB DDR4, 32GB eMMC | 1 | $45 | $45 |
| Real-Time Clock | GPS sync capable, ±1μs | 1 | $35 | $35 |

### Communication Modules  
| Component | Specification | Quantity | Unit Cost (USD) | Total (USD) |
|-----------|---------------|----------|-----------------|-------------|
| Ethernet PHY | 100Base-TX, isolated | 2 | $18 | $36 |
| Modbus Interface | RS485, isolated | 1 | $25 | $25 |
| CAN Transceiver | For ZSI communication | 1 | $12 | $12 |
| Cellular Modem | 4G LTE, backup comms | 1 | $150 | $150 |

### Actuator Interfaces
| Component | Specification | Quantity | Unit Cost (USD) | Total (USD) |
|-----------|---------------|----------|-----------------|-------------|
| SSR Driver Circuit | 15V gate drive, isolated | 6 | $35 | $210 |
| Contactor Driver | 24VDC coil, 10A contacts | 2 | $45 | $90 |
| Position Feedback | Auxiliary contacts readback | 4 | $20 | $80 |
| Arc Suppression | RC snubber networks | 6 | $15 | $90 |

### Power Supply & Safety
| Component | Specification | Quantity | Unit Cost (USD) | Total (USD) |
|-----------|---------------|----------|-----------------|-------------|
| Main Power Supply | 24VDC, 5A, 85-264VAC input | 1 | $95 | $95 |
| Backup Supercapacitor | 100F, 2.7V modules in series | 10 | $25 | $250 |
| Watchdog Timer | Independent hardware WDT | 1 | $18 | $18 |
| Trip Energy Storage | Dedicated trip supply | 1 | $65 | $65 |

### Enclosure & Installation
| Component | Specification | Quantity | Unit Cost (USD) | Total (USD) |
|-----------|---------------|----------|-----------------|-------------|
| DIN Rail Enclosure | IP54, 24 modules wide | 1 | $180 | $180 |
| Terminal Blocks | Spring-cage, 6mm² wire | 50 | $4 | $200 |
| Cable Glands | M20, IP68 rated | 15 | $8 | $120 |
| Grounding Kit | Earth bars, bonding | 1 | $45 | $45 |

**Total Protection Unit Cost: $5,694**

## External Switching Equipment (Per Feeder)

### Solid State Switching
| Component | Specification | Quantity | Unit Cost (USD) | Total (USD) |
|-----------|---------------|----------|-----------------|-------------|
| 3-Phase SSR Module | 480VAC, 200A, zero-cross | 1 | $1,200 | $1,200 |
| Heat Sink Assembly | Thermal management | 1 | $180 | $180 |
| Pre-charge Circuit | Soft-start for capacitive loads | 1 | $85 | $85 |

### Contactor Backup
| Component | Specification | Quantity | Unit Cost (USD) | Total (USD) |
|-----------|---------------|----------|-----------------|-------------|
| 3-Phase Contactor | 400A, 690VAC, 24VDC coil | 1 | $450 | $450 |
| Mechanical Interlock | Prevent simultaneous operation | 1 | $25 | $25 |

**Total Switching Equipment Cost: $1,940**

## System-Level Components

### Central Monitoring Station
| Component | Specification | Quantity | Unit Cost (USD) | Total (USD) |
|-----------|---------------|----------|-----------------|-------------|
| Industrial PC | Core i7, 16GB RAM, SSD | 1 | $1,800 | $1,800 |
| HMI Display | 24" industrial touchscreen | 2 | $650 | $1,300 |
| Network Switch | 24-port managed, PoE+ | 1 | $450 | $450 |
| UPS System | 2kVA, 10min backup | 1 | $800 | $800 |
| SCADA Software | Licensed per 100 points | 1 | $5,000 | $5,000 |

**Total Central Station Cost: $9,350**

### Communication Infrastructure  
| Component | Specification | Quantity | Unit Cost (USD) | Total (USD) |
|-----------|---------------|----------|-----------------|-------------|
| Fiber Optic Cable | Single-mode, per meter | 1000 | $2 | $2,000 |
| Network Switches | Per feeder location | 10 | $280 | $2,800 |
| GPS Antennas | Time synchronization | 10 | $120 | $1,200 |
| Installation Labor | Certified technicians | 40 hrs | $120 | $4,800 |

**Total Communication Infrastructure: $10,800**

## Complete System Summary (10 Feeders)

| Category | Cost per Feeder | Quantity | Total Cost |
|----------|-----------------|----------|------------|
| Protection Units | $5,694 | 10 | $56,940 |
| Switching Equipment | $1,940 | 10 | $19,400 |
| Central Station | $9,350 | 1 | $9,350 |
| Communication Infrastructure | $10,800 | 1 | $10,800 |
| **TOTAL SYSTEM COST** | | | **$96,490** |

## Optional Enhancements

### Advanced Features
| Component | Description | Cost (USD) |
|-----------|-------------|------------|
| Machine Learning Module | Enhanced arc fault detection | $2,500 |
| Cybersecurity Hardening | Advanced encryption, VPN | $3,500 |
| Weather Station Interface | Environmental monitoring | $1,200 |
| Mobile App Development | Smartphone/tablet interface | $15,000 |
| Regulatory Certification | IEC/UL testing and approval | $25,000 |

### Maintenance & Support (Annual)
| Service | Description | Cost (USD) |
|---------|-------------|------------|
| Software Updates | Firmware and algorithm updates | $2,400 |
| Remote Monitoring | 24/7 system health monitoring | $6,000 |
| Annual Calibration | On-site testing and calibration | $4,800 |
| Technical Support | Phone/email support contract | $3,600 |
| **TOTAL ANNUAL COST** | | **$16,800** |

## Cost Comparison vs Traditional Circuit Breakers

| System Type | Initial Cost | Annual Maintenance | 10-Year TCO |
|-------------|--------------|-------------------|-------------|
| Traditional MCCB System | $45,000 | $8,000 | $125,000 |
| Software Protection System | $96,490 | $16,800 | $264,490 |
| **Premium for Software System** | **+114%** | **+110%** | **+111%** |

## Justification for Premium Cost

1. **Enhanced Safety**: Sub-50ms arc fault detection vs 100+ms traditional
2. **Reduced Downtime**: Precise fault location and remote diagnostics  
3. **Improved Reliability**: No mechanical wear, longer service life
4. **Data Analytics**: Predictive maintenance and system optimization
5. **Regulatory Compliance**: Future-proof for evolving safety standards
6. **Cyber Security**: Protected against modern digital threats
7. **Interoperability**: Standards-based communication protocols