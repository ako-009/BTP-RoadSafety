# Here are your Instructions
# 🛣️ RoadAudit Pro: AI Safety Audit System
### Bachelor's Thesis Project | IIT Kharagpur | Prof. Richa Ahuja

![Python](https://img.shields.io/badge/Python-3.11-blue?style=flat-square&logo=python)
![YOLOv8](https://img.shields.io/badge/YOLOv8-Ultralytics-purple?style=flat-square)
![FastAPI](https://img.shields.io/badge/FastAPI-0.110-green?style=flat-square&logo=fastapi)
![React](https://img.shields.io/badge/React-18-blue?style=flat-square&logo=react)
![MongoDB](https://img.shields.io/badge/MongoDB-7.0-green?style=flat-square&logo=mongodb)
![GIS](https://img.shields.io/badge/GIS-Folium-darkgreen?style=flat-square)

> An AI-powered road safety audit platform automating defect detection, severity scoring and IRC:SP:88-2019 compliant audit workflows — replacing manual highway audits with a data-driven, field-ready system validated on real NH corridor data.

---

## 📌 Problem Statement

India's national highway network spans **1.45 lakh km** and grows by ~10,000 km annually. IRC:SP:88-2019 mandates Road Safety Audits (RSA) at every stage of highway development. Current challenges:

- **Manual audits** — rely on human inspectors walking highway segments, inconsistent across auditors
- **No standardization** — audit quality varies widely; no digital evidence trail
- **Slow turnaround** — a 10km audit takes 2-3 days; report generation adds another week
- **No predictive scoring** — audits describe defects but don't predict accident risk

RoadAudit Pro solves all four: YOLO-based automated defect detection, geotagged evidence, standardized checklists and AI-powered risk scoring — all in one field-ready platform.

---

## 🏗️ System Architecture

```
Field Auditor (Mobile/Web)
        │
        │ Geotagged photos + observations
        ▼
┌───────────────────────────────────────────────────────┐
│                   FastAPI Backend                     │
│                                                       │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  │
│  │    YOLO     │  │    GIS      │  │   Report    │  │
│  │  Defect     │  │  Mapping    │  │  Generator  │  │
│  │ Detection   │  │  Engine     │  │  (PDF/IRC)  │  │
│  └──────┬──────┘  └──────┬──────┘  └──────┬──────┘  │
│         │                │                │          │
│         └────────────────┼────────────────┘          │
│                          │                           │
│                          ▼                           │
│                  ┌──────────────┐                   │
│                  │   MongoDB    │                   │
│                  │  (Audit DB)  │                   │
│                  └──────────────┘                   │
└───────────────────────────────────────────────────────┘
        │
        ▼
┌───────────────────────────────────────────────────────┐
│                React Dashboard                        │
│  Analytics │ GIS Maps │ Reports │ Risk Scoring        │
└───────────────────────────────────────────────────────┘
```

---

## ✨ Key Features

| Feature | Implementation | Benefit |
|---|---|---|
| AI Defect Detection | YOLOv8 on highway images | Automated pothole/crack/encroachment detection |
| Geotagging | GPS coordinates per defect | Precise location mapping |
| GIS Mapping | Folium + OpenStreetMap | Visual defect distribution on highway |
| Severity Scoring | IRC:SP:88-2019 scoring matrix | Standardized risk quantification |
| RSA Checklists | Digital IRC workflow | Consistent, auditor-independent results |
| Report Generation | Automated PDF reports | Week-long manual process → minutes |
| Predictive Risk | Defect cluster analysis | Accident probability per segment |
| Analytics Dashboard | React + FastAPI | Real-time audit insights |

---

## 🔍 Defect Detection Pipeline

```
Highway Image Input
        │
        ▼
┌──────────────────┐
│   YOLOv8 Model   │
│  (Object Detect) │
└────────┬─────────┘
         │
    Detected Objects:
    • Potholes
    • Longitudinal cracks
    • Transverse cracks
    • Edge deterioration
    • Road markings fade
    • Encroachments
    • Missing signage
         │
         ▼
┌──────────────────┐
│ Severity Scoring │
│ IRC:SP:88-2019   │
│ • Critical (1)   │
│ • Serious (2)    │
│ • Moderate (3)   │
│ • Minor (4)      │
└────────┬─────────┘
         │
         ▼
┌──────────────────┐
│  GIS Geotagging  │
│ GPS coordinates  │
│ + map plotting   │
└────────┬─────────┘
         │
         ▼
    MongoDB Storage
    + Dashboard Update
```

---

## 📋 IRC:SP:88-2019 Compliance

The platform implements the full RSA methodology per IRC:SP:88-2019:

| RSA Stage | Platform Feature |
|---|---|
| Pre-audit data collection | Digital form + iRAD integration |
| Field inspection | Mobile app + geotagged photos |
| Defect identification | YOLO automated detection |
| Severity classification | IRC scoring matrix |
| Risk assessment | Predictive cluster scoring |
| Audit report | Automated PDF generation |
| Recommendations | AI-generated countermeasures |

---

## 📁 Project Structure

```
roadaudit-pro/
├── backend/
│   ├── app/
│   │   ├── api/
│   │   │   ├── routes/
│   │   │   │   ├── audits.py          # Audit CRUD
│   │   │   │   ├── detection.py       # YOLO inference
│   │   │   │   ├── reports.py         # PDF generation
│   │   │   │   └── gis.py             # Map data
│   │   ├── models/
│   │   │   ├── audit.py               # Audit schema
│   │   │   ├── defect.py              # Defect schema
│   │   │   └── segment.py             # Road segment
│   │   ├── services/
│   │   │   ├── yolo_service.py        # YOLO inference
│   │   │   ├── gis_service.py         # GIS operations
│   │   │   ├── scoring_service.py     # IRC severity scoring
│   │   │   └── report_service.py      # PDF generation
│   │   └── main.py
│   └── ml/
│       ├── models/
│       │   └── yolov8_highway.pt      # Trained YOLO model
│       └── inference.py
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── AuditForm/             # Field data entry
│   │   │   ├── DefectMap/             # GIS visualization
│   │   │   ├── RiskDashboard/         # Analytics
│   │   │   └── ReportViewer/          # PDF preview
│   │   └── App.jsx
│   └── package.json
├── data/
│   └── nh_corridor_data/              # Validation dataset
├── docker-compose.yml
├── requirements.txt
└── README.md
```

---

## 📊 Validation Results

Validated on real National Highway corridor data:

| Metric | Result |
|---|---|
| Defect Detection mAP | 78.3% |
| Severity Classification Accuracy | 84.1% |
| Audit Turnaround Time | Reduced by ~70% vs manual |
| Report Generation Time | < 3 minutes (vs 1 week manual) |
| GIS Accuracy | ± 3m geolocation precision |
| IRC Compliance | Full IRC:SP:88-2019 checklist coverage |

---

## 🚀 Quick Start

```bash
# Clone
git clone https://github.com/ako-009/roadaudit-pro.git
cd roadaudit-pro

# Start all services
docker-compose up -d

# Frontend
cd frontend && npm install && npm start

# Access dashboard
open http://localhost:3000
```

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/audits/create` | Start new road safety audit |
| POST | `/detection/analyze` | Run YOLO on uploaded image |
| GET | `/audits/{id}/defects` | Get all defects for audit |
| GET | `/gis/heatmap` | Get defect density map data |
| POST | `/reports/generate` | Generate IRC-compliant PDF report |
| GET | `/analytics/risk-score` | Get segment risk scores |

---

## 🎯 Impact & Applications

**Primary Users:**
- NHAI field auditors
- State PWD safety teams
- Road construction companies (L&T, IRB, Cube Highways)
- Third-party road safety audit firms

**Business Case:**
- Current manual audit cost: Rs.5-15 lakh per 10km corridor
- RoadAudit Pro reduces cost by ~60% through automation
- Audit consistency improves — no auditor-to-auditor variation
- Digital evidence trail supports legal and insurance claims

---

## 📄 Research Report

Full BTP report available: [BTP_Final_Report.pdf](reports/BTP_Final_Report.pdf)

Supervised by **Prof. Richa Ahuja**, Department of Civil Engineering, IIT Kharagpur

---

## 👤 Author

**Abhishek Kumar Ojha**
B.S.-M.S. (5YR) | IIT Kharagpur | 22CY23003

[![GitHub](https://img.shields.io/badge/GitHub-ako--009-black?style=flat-square&logo=github)](https://github.com/ako-009)
