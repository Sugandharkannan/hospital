/*
========================================================================
   NEXIS MEDICAL AI - CORE APPLICATION LOGIC (10 ACTIVE PROJECT FEEDS)
========================================================================
*/

// --- Core Data Definitions (All 10 Requested Projects) ---

const FEEDS = {
    imaging: {
        id: 'imaging',
        name: '1. Medical Imaging AI',
        image: 'medical_xray_scan.png',
        status: 'healthy',
        timestamp: '10 sec ago',
        detections: [
            {
                id: 'det-img-01',
                text: 'Tumor (Nodule L-2)',
                class: 'Tumor',
                conf: 0.98,
                x: 52,
                y: 44,
                w: 12,
                h: 12,
                severity: 'critical',
                description: 'A suspicious density clustering consistent with pulmonary nodule formation detected in upper lung quadrant.',
                nonTech: 'Smart Scan found a suspicious spot in the lung. Needs checking by a doctor to confirm if it is a tumor.'
            },
            {
                id: 'det-img-02',
                text: 'Bone Fracture (Clavicle)',
                class: 'Fracture',
                conf: 0.94,
                x: 18,
                y: 38,
                w: 10,
                h: 8,
                severity: 'warning',
                description: 'Sub-acute clavicle hairline fracture detected. Alignment is stable.',
                nonTech: 'Smart Scan spotted a hairline fracture (minor crack) in the collarbone. The bone is aligned and stable.'
            }
        ],
        dicom: {
            'Project Area': 'Medical Imaging AI',
            'Patient ID': 'PACS-DX-77492',
            'Patient Name': 'John Doe',
            'Modality': 'DX (Digital Radiography)',
            'Anatomical Region': 'CHEST',
            'AI Model Engine': 'NexisMed-RadCV v4.2.1',
            'Regulatory Status': 'FDA Class II Cleared'
        }
    },
    fall: {
        id: 'fall',
        name: '2. Patient Fall Detection',
        image: 'hospital_icu_monitoring.png',
        status: 'alerting',
        timestamp: 'Just now',
        detections: [
            {
                id: 'det-fall-01',
                text: 'Patient Fall Risk',
                class: 'Fall Risk Alert',
                conf: 0.92,
                x: 40,
                y: 28,
                w: 22,
                h: 46,
                severity: 'critical',
                description: 'Patient is sitting upright and leaning forward beyond safe gravity boundaries. Bed departure alert generated.',
                nonTech: 'Smart Camera detected the patient is sitting up and leaning far forward. They might fall out of bed. Nurses are notified.'
            }
        ],
        dicom: {
            'Project Area': 'Patient Fall Detection',
            'Channel ID': 'CAM-ICU-03',
            'Patient ID': 'PACS-ICU-90124',
            'Ward Location': 'ICU Ward 3 / Bed B',
            'AI Model Engine': 'YOLOv8x-Posture-Trained',
            'Alert Status': 'Active bed exit warning'
        }
    },
    ppe: {
        id: 'ppe',
        name: '3. PPE Compliance Monitoring',
        image: 'ppe_compliance.png',
        status: 'healthy',
        timestamp: '1 min ago',
        detections: [
            {
                id: 'det-ppe-01',
                text: 'Staff Mask Verified',
                class: 'Mask Detected',
                conf: 0.97,
                x: 35,
                y: 15,
                w: 14,
                h: 22,
                severity: 'info',
                description: 'N95 particulate respirator mask successfully verified on staff entering surgical corridor.',
                nonTech: 'Smart Camera verified that the entering nurse is wearing their surgical mask correctly.'
            },
            {
                id: 'det-ppe-02',
                text: 'Gown Compliance Okay',
                class: 'Gown Verified',
                conf: 0.91,
                x: 30,
                y: 32,
                w: 24,
                h: 48,
                severity: 'info',
                description: 'Full sterile body isolation gown compliance checked and approved.',
                nonTech: 'Smart Camera verified that the surgical isolation gown is correctly worn.'
            }
        ],
        dicom: {
            'Project Area': 'PPE Compliance Monitoring',
            'Location': 'Surgical Corridor Entry',
            'Channel ID': 'CAM-CORR-08',
            'Compliance Metrics': '100% compliant (Mask/Gown)',
            'AI Model Engine': 'YOLOv8-Safety-Classifier',
            'Regulation Status': 'OSHA Standard Checked'
        }
    },
    icu: {
        id: 'icu',
        name: '4. ICU Patient Monitoring',
        image: 'hospital_icu_monitoring.png',
        status: 'healthy',
        timestamp: '30 sec ago',
        detections: [
            {
                id: 'det-icu-01',
                text: 'Bed Rails Raised',
                class: 'Safety Rails',
                conf: 0.95,
                x: 30,
                y: 50,
                w: 35,
                h: 15,
                severity: 'info',
                description: 'Side safety bed rails are confirmed in raised position. Patient bed boundary is secure.',
                nonTech: 'Smart Camera verifies that the patient bed rails are raised to prevent the patient from rolling out of bed.'
            }
        ],
        dicom: {
            'Project Area': 'ICU Patient Monitoring',
            'Bed Assignment': 'Ward 3 / Bed B',
            'Patient ID': 'PACS-ICU-90124',
            'Sensor Modality': 'RGB-D Depth Feed',
            'AI Model Engine': 'YOLOv8-Safety-Classifier',
            'HIPAA Clearance': 'Approved Anonymized Feed'
        }
    },
    crowd: {
        id: 'crowd',
        name: '5. Hospital Crowd Analytics',
        image: 'crowd_analytics.png',
        status: 'healthy',
        timestamp: '4 min ago',
        detections: [
            {
                id: 'det-crowd-01',
                text: 'ER Reception Crowd',
                class: 'Crowd Density',
                conf: 0.88,
                x: 48,
                y: 30,
                w: 38,
                h: 36,
                severity: 'warning',
                description: 'High occupancy detected in Emergency Room waiting chairs. 8 patients queueing at reception desk.',
                nonTech: 'Smart Camera notices that the Emergency Room waiting area is starting to crowd. 8 patients are waiting.'
            }
        ],
        dicom: {
            'Project Area': 'Hospital Crowd Analytics',
            'Location': 'ER Triage Waiting Area',
            'Channel ID': 'CAM-ER-01',
            'Occupancy Count': '12 Persons Detected',
            'Queue Wait Estimate': '45 minutes',
            'AI Model Engine': 'YOLOv8-Crowd-Estimator'
        }
    },
    hygiene: {
        id: 'hygiene',
        name: '6. Hand Hygiene Monitoring',
        image: 'ppe_compliance.png',
        status: 'healthy',
        timestamp: '5 min ago',
        detections: [
            {
                id: 'det-hyg-01',
                text: 'Sanitizer Action Verified',
                class: 'Hygiene Event',
                conf: 0.96,
                x: 70,
                y: 40,
                w: 12,
                h: 22,
                severity: 'info',
                description: 'Staff hand sanitizer dispensing action successfully recognized at door entrance.',
                nonTech: 'Smart Camera spotted the doctor cleaning their hands at the wall sanitizer station.'
            }
        ],
        dicom: {
            'Project Area': 'Hand Hygiene Monitoring',
            'Location': 'Ward 3 Entrance corridor',
            'Hygiene compliance': 'Verified Compliance',
            'AI Model Engine': 'YOLOv8-Action-Classifier',
            'OSHA Score': '98.2% Department Rating'
        }
    },
    asset: {
        id: 'asset',
        name: '7. Asset Tracking',
        image: 'hospital_icu_monitoring.png',
        status: 'healthy',
        timestamp: '2 min ago',
        detections: [
            {
                id: 'det-asset-01',
                text: 'Ventilator ID-094',
                class: 'Asset Located',
                conf: 0.94,
                x: 23,
                y: 12,
                w: 12,
                h: 52,
                severity: 'info',
                description: 'Pulmonary ventilator tagged ID-094 located in active ward space. Status: Online.',
                nonTech: 'Smart Scan tracks the hospital ventilator machine and verifies its active location in Bed B.'
            }
        ],
        dicom: {
            'Project Area': 'Asset Tracking',
            'Asset Tag': 'MED-VENT-094',
            'Description': 'Hamilton-G5 ICU Ventilator',
            'Location': 'Ward 3 / Bed B bedside',
            'AI Model Engine': 'YOLOv8-Equipment-Tracker',
            'PACS Sync Status': 'Matched Assets Database'
        }
    },
    pathology: {
        id: 'pathology',
        name: '8. Digital Pathology',
        image: 'pathology_cells.png',
        status: 'healthy',
        timestamp: '2 min ago',
        detections: [
            {
                id: 'det-path-01',
                text: 'Atypical Nucleus (Cancer)',
                class: 'Cancer Cell',
                conf: 0.99,
                x: 28,
                y: 22,
                w: 14,
                h: 14,
                severity: 'critical',
                description: 'Nucleus shows high level of atypia: enlarged surface area and hyperchromasia. Consistent with adenocarcinomatous changes.',
                nonTech: 'Microscope analysis found an abnormal, mutated cell nucleus. This is a sign of possible cancer cells.'
            }
        ],
        dicom: {
            'Project Area': 'Digital Pathology',
            'Slide ID': 'PATH-SLI-094',
            'Patient ID': 'PACS-PATH-50021',
            'Stain Modality': 'H&E Stain Specimen',
            'Microscope Magnification': '40x Optical',
            'AI Model Engine': 'nnU-Net-Histology-Engine'
        }
    },
    ambulance: {
        id: 'ambulance',
        name: '9. Smart Ambulance Monitoring',
        image: 'smart_ambulance.png',
        status: 'healthy',
        timestamp: '3 min ago',
        detections: [
            {
                id: 'det-amb-01',
                text: 'Vital Monitor Secure',
                class: 'Equipment Secure',
                conf: 0.92,
                x: 15,
                y: 20,
                w: 28,
                h: 32,
                severity: 'info',
                description: 'Emergency vital signs monitor mount locks verified as engaged. Active telemetry stream active.',
                nonTech: 'Smart Camera verifies the paramedic vital monitor screen is locked safely in place during transit.'
            },
            {
                id: 'det-amb-02',
                text: 'Oxygen Level Checked',
                class: 'Gas Tank Check',
                conf: 0.89,
                x: 60,
                y: 45,
                w: 14,
                h: 36,
                severity: 'info',
                description: 'Ambulance primary oxygen gas regulator valve is tagged and tracked as open and nominal.',
                nonTech: 'Smart Camera checks that the oxygen tank regulator is correctly installed and ready for patient use.'
            }
        ],
        dicom: {
            'Project Area': 'Smart Ambulance Monitoring',
            'Ambulance Unit': 'Ambulance Unit Medic-12',
            'Active Dispatch ID': 'DISP-88231',
            'Paramedic Lead': 'E. MARTINEZ, NREMT',
            'AI Model Engine': 'YOLOv8-Safety-Classifier',
            'Regulatory Standard': 'State EMS Compliant'
        }
    },
    surgical: {
        id: 'surgical',
        name: '10. Surgical Instrument Tracking',
        image: 'surgical_laparoscopy.png',
        status: 'healthy',
        timestamp: '42 sec ago',
        detections: [
            {
                id: 'det-surg-01',
                text: 'Grasper Tool #01',
                class: 'Instrument Tracking',
                conf: 0.96,
                x: 14,
                y: 32,
                w: 26,
                h: 38,
                severity: 'info',
                description: 'Metallic surgical grasper tracked successfully. Coordinates mapped to navigation system.',
                nonTech: 'Smart Camera is tracking the surgical instrument in real-time to guide the surgeon.'
            },
            {
                id: 'det-surg-02',
                text: 'Tissue Margin Danger Zone',
                class: 'Margin Warning',
                conf: 0.88,
                x: 54,
                y: 48,
                w: 28,
                h: 22,
                severity: 'warning',
                description: 'Laparoscopic instrument is within 5mm proximity of critical anatomical tissue border.',
                nonTech: 'Smart Camera warns the surgeon that their tool is too close to a critical tissue border (danger zone).'
            }
        ],
        dicom: {
            'Project Area': 'Surgical Instrument Tracking',
            'System ID': 'ROB-SURG-08',
            'Lead Surgeon': 'DR. M. CHEN',
            'Active Instruments': '1 Tracked (Complete)',
            'Latency Speed': '6.4 ms (Ultra-Low)',
            'AI Model Engine': 'YOLOv8-SurgTool-Tracker'
        }
    }
};

// --- Generative AI Report Data ---
const GENAI_REPORTS = {
    xray: `
[REPORT TYPE: RADIOLOGICAL INTERPRETATION]
[STUDY MODALITY: CHEST DX RADIOGRAPH]
[SCAN REF: DX-77492-NEXIS]

1. FINDINGS SUMMARY (Non-Technical):
   * A suspicious spot (potential tumor nodule) measuring 14mm is located in the upper right lung field.
   * A clean hairline bone crack (fracture) is found in the left collarbone. The bone remains aligned and in place.

2. DETAILED FINDINGS (Technical):
   * Dense, well-defined mass of 14x12mm in right superior lobe. Minimal calcification. Primary neoplastic process cannot be excluded.
   * Hairline fracture of middle third of left clavicle. Bone alignment is intact. No displacement.

3. CLINICAL RISK ASSESSMENT:
   * **Lung Mass Risk**: MODERATE-HIGH. Requires tissue biopsy and chest CT scan to verify if malignancy (cancer) is present.
   * **Bone Fracture Risk**: LOW-MODERATE. Stable structure, no surgery needed.

4. NEXT-STEP TREATMENT SUGGESTIONS:
   * Arrange direct oncology consult for lung lesion.
   * Immobilize the left shoulder using a standard clavicle sling for 4 weeks.

5. FOLLOW-UP RECOMMENDATIONS:
   * Perform contrast-enhanced thoracic CT scan within 3 days.
   * Repeat baseline chest X-ray in 30 days to monitor fracture healing.
`,
    mri: `
[REPORT TYPE: NEUROLOGICAL INTERPRETATION]
[STUDY MODALITY: BRAIN MRI (T2 AXIAL)]
[SCAN REF: MRI-08122-NEXIS]

1. FINDINGS SUMMARY (Non-Technical):
   * A stroke region (dead tissue from blocked blood flow) measuring 34mm is detected in the left side of the brain. Urgent hospital intervention is required to prevent tissue damage.

2. DETAILED FINDINGS (Technical):
   * Well-defined area of hyperintensity in left parietal cortex measuring 34x32mm, consistent with acute ischemic infarction (stroke). Pronounced early cytotoxic edema present.

3. CLINICAL RISK ASSESSMENT:
   * **Stroke Risk**: CRITICAL EMERGENCY. Patient is at immediate risk of neurological motor/speech functional loss. Immediate action required.

4. NEXT-STEP TREATMENT SUGGESTIONS:
   * Initiate thrombolysis protocols immediately (e.g. administer intravenous tPA or plan endovascular thrombectomy if within time window).
   * Manage cerebral blood pressure parameters.

5. FOLLOW-UP RECOMMENDATIONS:
   * Move patient immediately to ICU Stroke Surveillance Bed.
   * Re-evaluate with follow-up brain MRI scan in 24 hours to monitor infarct growth or swelling.
`,
    ct: `
[REPORT TYPE: SOFT TISSUE INTERPRETATION]
[STUDY MODALITY: PULMONARY CT TRANSVERSE]
[SCAN REF: CT-9045-NEXIS]

1. FINDINGS SUMMARY (Non-Technical):
   * A localized abnormal density lesion is spotted inside the deep lung tissue. This could indicate localized infection or early cell growth.

2. DETAILED FINDINGS (Technical):
   * Solid nodular density measuring 16x14mm in left posterior pulmonary field. Visualized margins show subtle infiltration patterns.

3. CLINICAL RISK ASSESSMENT:
   * **Lesion Risk**: MODERATE. Requires contrast chest study to rule out active inflammatory tissue vs malignant growth.

4. NEXT-STEP TREATMENT SUGGESTIONS:
   * Order high-resolution contrast chest CT study.
   * Perform baseline sputum culture analysis.

5. FOLLOW-UP RECOMMENDATIONS:
   * Pulmonology specialist consult within 7 days.
`,
    pathology: `
[REPORT TYPE: PATHOLOGY ANALYSIS]
[STUDY MODALITY: WHOLE SLIDE HISTOLOGY H&E]
[SCAN REF: PATH-SLI-094]

1. FINDINGS SUMMARY (Non-Technical):
   * Microscope scan of lung biopsy tissue shows abnormal, mutated cell nuclei stained dark purple. This matches indicators of active tissue cancer cells.

2. DETAILED FINDINGS (Technical):
   * Histopathological slice showing cells with marked nuclear atypia: hyperchromatic nuclei, prominent nucleoli, and cellular pleomorphism. Consistent with primary pulmonary adenocarcinoma.

3. CLINICAL RISK ASSESSMENT:
   * **Tissue Malignancy Risk**: HIGH. Rapid cell division metrics noted. Urgent oncologist review necessary.

4. NEXT-STEP TREATMENT SUGGESTIONS:
   * Plan surgical resection of tissue margin if staging parameters permit.
   * Arrange baseline oncology staging exams.

5. FOLLOW-UP RECOMMENDATIONS:
   * Oncology staging panel (PET-CT) to rule out metastatic pathways.
   * Pathology second opinion review.
`
};

// --- Application State ---
let currentView = 'infographic'; // 'infographic' or 'dashboard'
let currentFeedId = 'imaging';
let minConfidenceThreshold = 0.50; // from slider (0.15 - 0.95)
let boundingBoxesVisible = true;
let simulationActive = true;
let simulationInterval = null;

// Initial alerts loaded in Alert Center
let alertsList = [
    {
        id: 'alt-001',
        feedId: 'fall',
        title: 'Fall Risk Detected',
        severity: 'critical',
        message: 'Patient in ICU Ward 3 attempting unassisted bed departure.',
        time: 'Just now',
        detectionId: 'det-fall-01'
    },
    {
        id: 'alt-002',
        feedId: 'imaging',
        title: 'Pulmonary Tumor Spotted',
        severity: 'critical',
        message: 'Atypical lung density identified on Scanner Chest-XRay B.',
        time: '5 min ago',
        detectionId: 'det-img-01'
    },
    {
        id: 'alt-003',
        feedId: 'surgical',
        title: 'Surgical Margin Warning',
        severity: 'warning',
        message: 'Forceps grasper tool approaching hepatobiliary margin.',
        time: '15 min ago',
        detectionId: 'det-surg-02'
    }
];

// --- App Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize Icons
    lucide.createIcons();
    
    // 2. Render Dashboard Feed list and viewport
    renderFeedsList();
    renderAlertsList();
    loadFeed(currentFeedId);

    // 3. Start Simulation Engine
    startSimulation();

    // 4. Load initial GenAI report typewriter on page 2
    generateGenAIReport('xray');
});

// --- Tab & Navigation Handlers ---

function switchView(viewName) {
    currentView = viewName;
    
    // Manage tab classes
    document.getElementById('tab-infographic').classList.toggle('active', viewName === 'infographic');
    document.getElementById('tab-dashboard').classList.toggle('active', viewName === 'dashboard');
    
    document.getElementById('infographic-view').classList.toggle('active', viewName === 'infographic');
    document.getElementById('dashboard-view').classList.toggle('active', viewName === 'dashboard');
    
    // Force draw boxes if switching to dashboard
    if (viewName === 'dashboard') {
        setTimeout(() => {
            loadFeed(currentFeedId);
        }, 100);
    }
}

// --- Generative AI Assistant Typewriter Simulator ---
let typewriterTimer = null;

function generateGenAIReport(scanType) {
    const reportText = GENAI_REPORTS[scanType];
    const container = document.getElementById('genai-report-content');
    
    if (typewriterTimer) {
        clearInterval(typewriterTimer);
    }
    
    container.innerHTML = `<span style="color:var(--text-muted);">Model is ingesting image... Initializing clinical reasoning...</span>`;
    
    let index = 0;
    setTimeout(() => {
        container.innerHTML = '';
        const lines = reportText.split('\n');
        let currentLine = 0;
        
        typewriterTimer = setInterval(() => {
            if (currentLine >= lines.length) {
                clearInterval(typewriterTimer);
                return;
            }
            
            const p = document.createElement('div');
            p.style.minHeight = '14px';
            p.innerHTML = lines[currentLine];
            container.appendChild(p);
            
            // Auto scroll container
            const box = document.getElementById('genai-clinical-report');
            box.scrollTop = box.scrollHeight;
            
            currentLine++;
        }, 80); // Rapid line-by-line typewriter for clinical document feel
    }, 800);
}

// --- Live Dashboard Operations ---

function renderFeedsList() {
    const container = document.getElementById('feed-list-container');
    if (!container) return;
    container.innerHTML = '';

    Object.values(FEEDS).forEach(feed => {
        const isAlerting = alertsList.some(a => a.feedId === feed.id && a.severity === 'critical');
        
        const item = document.createElement('button');
        item.className = `feed-item ${feed.id === currentFeedId ? 'active' : ''}`;
        item.onclick = () => loadFeed(feed.id);
        
        // Custom styling for feed buttons to match new corporate theme
        item.style.width = '100%';
        item.style.padding = '10px 12px';
        item.style.background = feed.id === currentFeedId ? 'var(--primary-bg)' : 'rgba(255, 255, 255, 0.01)';
        item.style.border = `1px solid ${feed.id === currentFeedId ? 'var(--primary-glow)' : 'var(--border-color)'}`;
        item.style.borderRadius = '6px';
        item.style.cursor = 'pointer';
        item.style.textAlign = 'left';
        item.style.marginBottom = '6px';
        item.style.transition = 'var(--transition-fast)';

        item.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2px;">
                <span style="font-size: 12px; font-weight: 700; color: var(--text-primary);">${feed.name}</span>
                <span class="feed-status ${isAlerting ? 'alerting' : ''}" style="width: 7px; height: 7px; border-radius: 50%; background: ${isAlerting ? 'var(--danger)' : 'var(--success)'}; box-shadow: 0 0 6px ${isAlerting ? 'var(--danger-glow)' : 'var(--success-glow)'}"></span>
            </div>
            <div style="font-size: 10px; color: var(--text-secondary);">${feed.dicom['Project Area'] || 'Clinical Module'}</div>
        `;
        
        container.appendChild(item);
    });
}

function renderAlertsList() {
    const container = document.getElementById('alert-feed-container');
    if (!container) return;
    container.innerHTML = '';

    alertsList.forEach(alert => {
        const card = document.createElement('div');
        card.className = `alert-card ${alert.severity}`;
        card.onclick = () => {
            loadFeed(alert.feedId);
            if (alert.detectionId) {
                setTimeout(() => highlightDetection(alert.detectionId), 150);
            }
        };

        card.innerHTML = `
            <div class="alert-card-header">
                <span class="alert-title">${alert.title}</span>
                <span class="alert-severity">${alert.severity}</span>
            </div>
            <p class="alert-message">${alert.message}</p>
            <div class="alert-time-row">
                <span>Feed: ${FEEDS[alert.feedId].name.slice(3)}</span>
                <span>${alert.time}</span>
            </div>
        `;

        container.appendChild(card);
    });
}

function loadFeed(feedId) {
    currentFeedId = feedId;
    const feed = FEEDS[feedId];
    
    // Update active state in sidebar list
    renderFeedsList();

    // Update viewport elements
    document.getElementById('viewport-main-image').src = feed.image;
    document.getElementById('viewport-feed-name').textContent = feed.name;
    
    const isAlerting = alertsList.some(a => a.feedId === feedId && a.severity === 'critical');
    const dot = document.getElementById('viewport-status-dot');
    dot.className = `feed-status ${isAlerting ? 'alerting' : ''}`;
    dot.style.background = isAlerting ? 'var(--danger)' : 'var(--success)';
    dot.style.boxShadow = `0 0 8px ${isAlerting ? 'var(--danger-glow)' : 'var(--success-glow)'}`;

    // Render DICOM metadata
    renderDICOMMetadata(feed.dicom);

    // Draw overlays
    drawBoundingBoxes();
}

function drawBoundingBoxes() {
    const overlay = document.getElementById('viewport-box-overlay');
    if (!overlay) return;
    overlay.innerHTML = '';
    
    if (!boundingBoxesVisible) {
        document.getElementById('active-detections-count').textContent = '0';
        return;
    }

    const feed = FEEDS[currentFeedId];
    const visibleDetections = feed.detections.filter(d => d.conf >= minConfidenceThreshold);
    document.getElementById('active-detections-count').textContent = visibleDetections.length;

    visibleDetections.forEach(det => {
        const box = document.createElement('div');
        box.className = `bbox ${det.severity}`;
        box.id = `bbox-${det.id}`;
        box.style.position = 'absolute';
        box.style.border = '2px solid';
        box.style.borderRadius = '4px';
        box.style.pointerEvents = 'auto';
        box.style.cursor = 'pointer';
        box.style.left = `${det.x}%`;
        box.style.top = `${det.y}%`;
        box.style.width = `${det.w}%`;
        box.style.height = `${det.h}%`;
        
        const borderColor = det.severity === 'critical' ? 'var(--danger)' : (det.severity === 'warning' ? 'var(--warning)' : 'var(--success)');
        box.style.borderColor = borderColor;
        box.style.boxShadow = `0 0 10px rgba(0,0,0,0.5)`;
        
        box.innerHTML = `
            <span class="bbox-label" style="position: absolute; top: -20px; left: -2px; padding: 1px 6px; font-size: 10px; font-weight: 700; color: white; border-radius: 3px 3px 0 0; white-space: nowrap; background: ${borderColor}">
                ${det.class} (${Math.round(det.conf * 100)}%)
            </span>
        `;

        // Tooltips
        box.addEventListener('mouseenter', (e) => showTooltip(e, det));
        box.addEventListener('mouseleave', hideTooltip);
        box.addEventListener('click', (e) => {
            e.stopPropagation();
            inspectDetection(det);
        });

        overlay.appendChild(box);
    });
}

function highlightDetection(detId) {
    const element = document.getElementById(`bbox-${detId}`);
    if (element) {
        element.style.animation = 'pulseRed 0.5s 4';
        switchInspectorTab('dicom');
        const feed = FEEDS[currentFeedId];
        const det = feed.detections.find(d => d.id === detId);
        if (det) inspectDetection(det);
    }
}

function inspectDetection(det) {
    switchInspectorTab('dicom');

    const badge = document.getElementById('details-class-badge');
    badge.textContent = `${det.class} (${Math.round(det.conf * 100)}%)`;
    badge.style.background = det.severity === 'critical' ? 'var(--danger-glow)' : (det.severity === 'warning' ? 'var(--warning-glow)' : 'var(--success-glow)');
    badge.style.color = det.severity === 'critical' ? '#fca5a5' : (det.severity === 'warning' ? '#fde047' : 'var(--success-light)');

    const desc = document.getElementById('details-class-description');
    desc.innerHTML = `
        <strong>Label:</strong> ${det.text}<br>
        <strong>Region Coordinates:</strong> x=${det.x}%, y=${det.y}%, w=${det.w}%, h=${det.h}%<br><br>
        <strong style="color:var(--success-light)">Plain English Explanation:</strong><br>
        ${det.nonTech}<br><br>
        <strong>Clinical AI Findings:</strong><br>${det.description}
    `;
}

function showTooltip(e, det) {
    const tooltip = document.getElementById('bbox-tooltip-popup');
    const containerRect = document.getElementById('viewport-container').getBoundingClientRect();
    const boxRect = e.target.getBoundingClientRect();

    tooltip.innerHTML = `
        <div style="font-weight:700; color:var(--white); margin-bottom:4px;">${det.text}</div>
        <div style="font-size:11px; color:var(--success-light); margin-bottom:4px;"><strong>Plain English:</strong> ${det.nonTech}</div>
        <div style="color:var(--text-secondary); font-size:10px;">Confidence: <span style="font-weight:700; color:white;">${Math.round(det.conf*100)}%</span></div>
    `;

    // Tooltip position computations
    const left = boxRect.left - containerRect.left + (boxRect.width / 2) - 100;
    const top = boxRect.top - containerRect.top - 80;

    tooltip.style.left = `${left}px`;
    tooltip.style.top = `${top}px`;
    tooltip.classList.add('visible');
}

function hideTooltip() {
    document.getElementById('bbox-tooltip-popup').classList.remove('visible');
}

function renderDICOMMetadata(dicom) {
    const container = document.getElementById('dicom-metadata-container');
    if (!container) return;
    container.innerHTML = '';

    Object.entries(dicom).forEach(([key, val]) => {
        const row = document.createElement('div');
        row.className = 'meta-row';
        row.innerHTML = `
            <span class="meta-key">${key}</span>
            <span class="meta-val">${val}</span>
        `;
        container.appendChild(row);
    });
}

function switchInspectorTab(tabName) {
    document.getElementById('tab-btn-alerts').classList.toggle('active', tabName === 'alerts');
    document.getElementById('tab-btn-dicom').classList.toggle('active', tabName === 'dicom');

    document.getElementById('inspector-panel-alerts').style.display = tabName === 'alerts' ? 'block' : 'none';
    document.getElementById('inspector-panel-dicom').style.display = tabName === 'dicom' ? 'block' : 'none';
}

function updateConfidenceSlider(val) {
    minConfidenceThreshold = parseFloat(val) / 100;
    document.getElementById('confidence-display-val').textContent = minConfidenceThreshold.toFixed(2);
    drawBoundingBoxes();
}

function toggleBoundingBoxes() {
    boundingBoxesVisible = !boundingBoxesVisible;
    const textSpan = document.getElementById('toggle-boxes-text');
    const icon = document.getElementById('toggle-boxes-icon');

    if (boundingBoxesVisible) {
        textSpan.textContent = 'Hide Boxes';
        icon.setAttribute('data-lucide', 'eye');
    } else {
        textSpan.textContent = 'Show Boxes';
        icon.setAttribute('data-lucide', 'eye-off');
    }
    lucide.createIcons();
    drawBoundingBoxes();
}

// --- Simulation System ---

function startSimulation() {
    if (simulationInterval) clearInterval(simulationInterval);

    simulationInterval = setInterval(() => {
        if (!simulationActive) return;

        const feedIds = Object.keys(FEEDS);
        const randomFeedId = feedIds[Math.floor(Math.random() * feedIds.length)];
        
        const mockAlerts = [
            {
                title: 'Clean Room Compliance',
                message: 'PPE check complete. Clean corridor staff mask detected.',
                severity: 'info'
            },
            {
                title: 'Bed Departure Risk',
                message: 'Posture drift checked. ICU Ward-3 fall matrix analyzed.',
                severity: 'info'
            },
            {
                title: 'Hand Sanitizer Event',
                message: 'Action detection sync verified hygiene compliant entry.',
                severity: 'info'
            },
            {
                title: 'Vital Mount Status Check',
                message: 'Smart Ambulance locks check finished. Nominal telemetry.',
                severity: 'info'
            }
        ];

        const alertTemplate = mockAlerts[Math.floor(Math.random() * mockAlerts.length)];
        const newAlert = {
            id: `alt-${Date.now()}`,
            feedId: randomFeedId,
            title: alertTemplate.title,
            severity: alertTemplate.severity,
            message: alertTemplate.message,
            time: 'Just now'
        };

        alertsList.unshift(newAlert);
        if (alertsList.length > 5) alertsList.pop();

        renderFeedsList();
        renderAlertsList();
    }, 15000);
}

function toggleSimulation() {
    const chk = document.getElementById('sim-toggle-checkbox');
    simulationActive = chk.checked;
}

function triggerManualAlert() {
    // Inject fall risk critical warning
    const newAlert = {
        id: `alt-manual-${Date.now()}`,
        feedId: 'fall',
        title: 'CRITICAL FALL RISK',
        severity: 'critical',
        message: 'Patient Bed B sitting up and leaning. Active fall probability exceeds threshold.',
        time: 'Just now',
        detectionId: 'det-fall-01'
    };

    alertsList.unshift(newAlert);
    if (alertsList.length > 5) alertsList.pop();

    renderFeedsList();
    renderAlertsList();
    
    // Select fall feed and highlight box
    loadFeed('fall');
    setTimeout(() => highlightDetection('det-fall-01'), 150);
}
