from fastapi import FastAPI, APIRouter, File, UploadFile, HTTPException, Form
from fastapi.responses import FileResponse
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional
import uuid
from datetime import datetime, timezone
import shutil
from reportlab.lib.pagesizes import letter, A4
from reportlab.lib import colors
from reportlab.lib.units import inch
from reportlab.platypus import SimpleDocTemplate, Table, TableStyle, Paragraph, Spacer, Image as RLImage, PageBreak
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.enums import TA_CENTER, TA_LEFT
import csv
import random

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create upload directories
UPLOAD_DIR = ROOT_DIR / 'uploads'
REPORTS_DIR = ROOT_DIR / 'reports'
UPLOAD_DIR.mkdir(exist_ok=True)
REPORTS_DIR.mkdir(exist_ok=True)

app = FastAPI()
api_router = APIRouter(prefix="/api")

# Define Models
class JobCreate(BaseModel):
    name: str
    location: str
    latitude: float
    longitude: float

class Job(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str
    name: str
    location: str
    status: str
    uploadDate: str
    filesCount: int
    coordinates: dict
    detectionCount: int = 0

class Detection(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str
    jobId: str
    imageUrl: str
    detectionType: str
    confidence: float
    coordinates: dict
    boundingBox: dict
    timestamp: str
    severity: str

class IRCChecklistItem(BaseModel):
    category: str
    item: str
    status: str  # Yes/No/NA
    comments: str
    recommendation: str
    priority: str  # High/Medium/Low

class Report(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str
    jobId: str
    generatedAt: str
    pdfPath: str
    csvPath: str
    checklist: List[dict]

# IRC:SP:88 Table 7.5 Checklist - Case Study 4: Safety Audit of Existing Roads
IRC_CHECKLIST_TEMPLATE = [
    {"category": "Geometric Design", "item": "Adequacy of sight distance at curves", "status": "NA", "comments": "", "recommendation": "", "priority": "High"},
    {"category": "Geometric Design", "item": "Adequacy of horizontal curve radius", "status": "NA", "comments": "", "recommendation": "", "priority": "High"},
    {"category": "Geometric Design", "item": "Adequacy of super-elevation", "status": "NA", "comments": "", "recommendation": "", "priority": "Medium"},
    {"category": "Geometric Design", "item": "Adequacy of transition curves", "status": "NA", "comments": "", "recommendation": "", "priority": "Medium"},
    {"category": "Pavement & Surface", "item": "Pavement condition and maintenance", "status": "NA", "comments": "", "recommendation": "", "priority": "High"},
    {"category": "Pavement & Surface", "item": "Skid resistance of pavement surface", "status": "NA", "comments": "", "recommendation": "", "priority": "High"},
    {"category": "Pavement & Surface", "item": "Presence of potholes and cracks", "status": "NA", "comments": "", "recommendation": "", "priority": "High"},
    {"category": "Road Furniture & Signs", "item": "Adequacy of road signs", "status": "NA", "comments": "", "recommendation": "", "priority": "Medium"},
    {"category": "Road Furniture & Signs", "item": "Adequacy of road markings", "status": "NA", "comments": "", "recommendation": "", "priority": "Medium"},
    {"category": "Road Furniture & Signs", "item": "Presence of guard rails/barriers", "status": "NA", "comments": "", "recommendation": "", "priority": "High"},
    {"category": "Road Furniture & Signs", "item": "Adequacy of street lighting", "status": "NA", "comments": "", "recommendation": "", "priority": "Medium"},
    {"category": "Drainage & Shoulders", "item": "Adequacy of drainage system", "status": "NA", "comments": "", "recommendation": "", "priority": "High"},
    {"category": "Drainage & Shoulders", "item": "Condition of shoulders", "status": "NA", "comments": "", "recommendation": "", "priority": "Medium"},
    {"category": "Drainage & Shoulders", "item": "Side slope stability", "status": "NA", "comments": "", "recommendation": "", "priority": "High"},
    {"category": "Intersections", "item": "Visibility at intersections", "status": "NA", "comments": "", "recommendation": "", "priority": "High"},
    {"category": "Intersections", "item": "Traffic control at intersections", "status": "NA", "comments": "", "recommendation": "", "priority": "High"},
    {"category": "Intersections", "item": "Pedestrian crossing facilities", "status": "NA", "comments": "", "recommendation": "", "priority": "Medium"},
    {"category": "Safety Features", "item": "Clear zone from edge of carriageway", "status": "NA", "comments": "", "recommendation": "", "priority": "High"},
    {"category": "Safety Features", "item": "Treatment of roadside hazards", "status": "NA", "comments": "", "recommendation": "", "priority": "High"},
    {"category": "Safety Features", "item": "Provision for vulnerable road users", "status": "NA", "comments": "", "recommendation": "", "priority": "Medium"},
]

# Stub inference - generates random detections
def stub_inference_detect(image_path: str, job_id: str, lat: float, lng: float):
    detection_types = ["Pothole", "Crack", "Missing Sign", "Damaged Guard Rail", "Poor Marking", "Drainage Issue"]
    severity_levels = ["High", "Medium", "Low"]
    
    # Generate 1-3 random detections per image
    num_detections = random.randint(1, 3)
    detections = []
    
    for i in range(num_detections):
        detection = {
            "id": str(uuid.uuid4()),
            "jobId": job_id,
            "imageUrl": f"/api/uploads/{Path(image_path).name}",
            "detectionType": random.choice(detection_types),
            "confidence": round(random.uniform(0.75, 0.98), 2),
            "coordinates": {
                "type": "Point",
                "coordinates": [lng + random.uniform(-0.001, 0.001), lat + random.uniform(-0.001, 0.001)]
            },
            "boundingBox": {
                "x": random.randint(50, 400),
                "y": random.randint(50, 300),
                "width": random.randint(100, 200),
                "height": random.randint(80, 150)
            },
            "timestamp": datetime.now(timezone.utc).isoformat(),
            "severity": random.choice(severity_levels)
        }
        detections.append(detection)
    
    return detections

def generate_pdf_report(job: dict, detections: List[dict], report_id: str):
    pdf_path = REPORTS_DIR / f"report_{report_id}.pdf"
    doc = SimpleDocTemplate(str(pdf_path), pagesize=A4)
    story = []
    styles = getSampleStyleSheet()
    
    # Custom styles
    title_style = ParagraphStyle(
        'CustomTitle',
        parent=styles['Heading1'],
        fontSize=24,
        textColor=colors.HexColor('#1a5490'),
        spaceAfter=30,
        alignment=TA_CENTER
    )
    
    heading_style = ParagraphStyle(
        'CustomHeading',
        parent=styles['Heading2'],
        fontSize=16,
        textColor=colors.HexColor('#2c5f8d'),
        spaceAfter=12,
        spaceBefore=12
    )
    
    # Title
    story.append(Paragraph("ROAD SAFETY AUDIT REPORT", title_style))
    story.append(Paragraph(f"IRC:SP:88 Compliance Report", styles['Heading3']))
    story.append(Spacer(1, 0.3*inch))
    
    # Job Information
    story.append(Paragraph("Audit Information", heading_style))
    job_data = [
        ["Audit Name:", job['name']],
        ["Location:", job['location']],
        ["Date:", datetime.now(timezone.utc).strftime('%Y-%m-%d')],
        ["Total Detections:", str(len(detections))],
        ["Status:", job['status']]
    ]
    job_table = Table(job_data, colWidths=[2*inch, 4*inch])
    job_table.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (0, -1), colors.HexColor('#e8f4f8')),
        ('TEXTCOLOR', (0, 0), (-1, -1), colors.black),
        ('ALIGN', (0, 0), (-1, -1), 'LEFT'),
        ('FONTNAME', (0, 0), (0, -1), 'Helvetica-Bold'),
        ('FONTSIZE', (0, 0), (-1, -1), 10),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 8),
        ('GRID', (0, 0), (-1, -1), 0.5, colors.grey)
    ]))
    story.append(job_table)
    story.append(Spacer(1, 0.4*inch))
    
    # IRC:SP:88 Table 7.5 Checklist
    story.append(Paragraph("IRC:SP:88 Table 7.5 - Safety Audit Checklist", heading_style))
    story.append(Paragraph("Case Study 4: Safety Audit of Existing Roads", styles['Normal']))
    story.append(Spacer(1, 0.2*inch))
    
    # Auto-fill checklist based on detections
    checklist = [item.copy() for item in IRC_CHECKLIST_TEMPLATE]
    for detection in detections:
        det_type = detection['detectionType'].lower()
        if 'pothole' in det_type or 'crack' in det_type:
            for item in checklist:
                if 'pavement condition' in item['item'].lower() or 'potholes' in item['item'].lower():
                    item['status'] = 'No'
                    item['comments'] = f"Detected {detection['detectionType']} with {detection['confidence']*100}% confidence"
                    item['recommendation'] = f"Immediate repair required for {detection['detectionType']}"
        elif 'sign' in det_type:
            for item in checklist:
                if 'road signs' in item['item'].lower():
                    item['status'] = 'No'
                    item['comments'] = f"Missing or damaged sign detected"
                    item['recommendation'] = "Install/replace road signage as per IRC standards"
        elif 'guard rail' in det_type:
            for item in checklist:
                if 'guard rails' in item['item'].lower():
                    item['status'] = 'No'
                    item['comments'] = f"Damaged guard rail detected"
                    item['recommendation'] = "Repair/replace guard rails immediately"
        elif 'marking' in det_type:
            for item in checklist:
                if 'road markings' in item['item'].lower():
                    item['status'] = 'No'
                    item['comments'] = f"Poor road markings detected"
                    item['recommendation'] = "Repaint road markings for better visibility"
        elif 'drainage' in det_type:
            for item in checklist:
                if 'drainage' in item['item'].lower():
                    item['status'] = 'No'
                    item['comments'] = f"Drainage issue detected"
                    item['recommendation'] = "Clean and maintain drainage system"
    
    # Create checklist table
    checklist_data = [['Category', 'Checklist Item', 'Status', 'Comments', 'Recommendation', 'Priority']]
    for item in checklist:
        checklist_data.append([
            Paragraph(item['category'], styles['Normal']),
            Paragraph(item['item'], styles['Normal']),
            item['status'],
            Paragraph(item['comments'] if item['comments'] else '-', styles['Normal']),
            Paragraph(item['recommendation'] if item['recommendation'] else '-', styles['Normal']),
            item['priority']
        ])
    
    checklist_table = Table(checklist_data, colWidths=[1.2*inch, 1.8*inch, 0.6*inch, 1.5*inch, 1.5*inch, 0.7*inch])
    checklist_table.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), colors.HexColor('#2c5f8d')),
        ('TEXTCOLOR', (0, 0), (-1, 0), colors.whitesmoke),
        ('ALIGN', (0, 0), (-1, -1), 'LEFT'),
        ('VALIGN', (0, 0), (-1, -1), 'TOP'),
        ('FONTNAME', (0, 0), (-1, 0), 'Helvetica-Bold'),
        ('FONTSIZE', (0, 0), (-1, 0), 9),
        ('FONTSIZE', (0, 1), (-1, -1), 8),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 6),
        ('GRID', (0, 0), (-1, -1), 0.5, colors.grey),
        ('ROWBACKGROUNDS', (0, 1), (-1, -1), [colors.white, colors.HexColor('#f5f5f5')])
    ]))
    story.append(checklist_table)
    story.append(PageBreak())
    
    # Detection Summary
    story.append(Paragraph("Detection Summary", heading_style))
    story.append(Spacer(1, 0.2*inch))
    
    detection_data = [['Detection Type', 'Severity', 'Confidence', 'Location']]
    for detection in detections[:10]:  # Limit to first 10 for PDF
        detection_data.append([
            detection['detectionType'],
            detection['severity'],
            f"{detection['confidence']*100:.0f}%",
            f"{detection['coordinates']['coordinates'][1]:.4f}, {detection['coordinates']['coordinates'][0]:.4f}"
        ])
    
    detection_table = Table(detection_data, colWidths=[2*inch, 1.5*inch, 1.5*inch, 2.3*inch])
    detection_table.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), colors.HexColor('#2c5f8d')),
        ('TEXTCOLOR', (0, 0), (-1, 0), colors.whitesmoke),
        ('ALIGN', (0, 0), (-1, -1), 'CENTER'),
        ('FONTNAME', (0, 0), (-1, 0), 'Helvetica-Bold'),
        ('FONTSIZE', (0, 0), (-1, 0), 10),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 8),
        ('GRID', (0, 0), (-1, -1), 0.5, colors.grey),
        ('ROWBACKGROUNDS', (0, 1), (-1, -1), [colors.white, colors.HexColor('#f5f5f5')])
    ]))
    story.append(detection_table)
    
    doc.build(story)
    return str(pdf_path), checklist

def generate_csv_report(job: dict, detections: List[dict], checklist: List[dict], report_id: str):
    csv_path = REPORTS_DIR / f"report_{report_id}.csv"
    
    with open(csv_path, 'w', newline='') as csvfile:
        writer = csv.writer(csvfile)
        
        # Job Information
        writer.writerow(['ROAD SAFETY AUDIT REPORT - IRC:SP:88'])
        writer.writerow(['Audit Name', job['name']])
        writer.writerow(['Location', job['location']])
        writer.writerow(['Date', datetime.now(timezone.utc).strftime('%Y-%m-%d')])
        writer.writerow(['Total Detections', len(detections)])
        writer.writerow([])
        
        # IRC Checklist
        writer.writerow(['IRC:SP:88 TABLE 7.5 - SAFETY AUDIT CHECKLIST'])
        writer.writerow(['Category', 'Checklist Item', 'Status', 'Comments', 'Recommendation', 'Priority'])
        for item in checklist:
            writer.writerow([item['category'], item['item'], item['status'], item['comments'], item['recommendation'], item['priority']])
        writer.writerow([])
        
        # Detections
        writer.writerow(['DETECTION DETAILS'])
        writer.writerow(['Detection Type', 'Severity', 'Confidence', 'Latitude', 'Longitude', 'Timestamp'])
        for detection in detections:
            writer.writerow([
                detection['detectionType'],
                detection['severity'],
                f"{detection['confidence']*100:.0f}%",
                detection['coordinates']['coordinates'][1],
                detection['coordinates']['coordinates'][0],
                detection['timestamp']
            ])
    
    return str(csv_path)

@api_router.get("/")
async def root():
    return {"message": "Road Safety Audit API", "version": "1.0.0"}

@api_router.post("/jobs", response_model=Job)
async def create_job(job_input: JobCreate):
    job_id = str(uuid.uuid4())
    job_dict = {
        "id": job_id,
        "name": job_input.name,
        "location": job_input.location,
        "status": "created",
        "uploadDate": datetime.now(timezone.utc).isoformat(),
        "filesCount": 0,
        "coordinates": {
            "type": "Point",
            "coordinates": [job_input.longitude, job_input.latitude]
        },
        "detectionCount": 0
    }
    
    await db.jobs.insert_one(job_dict)
    return Job(**job_dict)

@api_router.get("/jobs", response_model=List[Job])
async def get_jobs():
    jobs = await db.jobs.find({}, {"_id": 0}).to_list(100)
    return jobs

@api_router.get("/jobs/{job_id}", response_model=Job)
async def get_job(job_id: str):
    job = await db.jobs.find_one({"id": job_id}, {"_id": 0})
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")
    return Job(**job)

@api_router.post("/jobs/{job_id}/upload")
async def upload_files(job_id: str, files: List[UploadFile] = File(...)):
    job = await db.jobs.find_one({"id": job_id})
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")
    
    job_upload_dir = UPLOAD_DIR / job_id
    job_upload_dir.mkdir(exist_ok=True)
    
    uploaded_files = []
    all_detections = []
    
    for file in files:
        file_path = job_upload_dir / file.filename
        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)
        uploaded_files.append(str(file_path))
        
        # Run stub inference
        lat = job['coordinates']['coordinates'][1]
        lng = job['coordinates']['coordinates'][0]
        detections = stub_inference_detect(str(file_path), job_id, lat, lng)
        
        # Save detections to database
        for detection in detections:
            await db.detections.insert_one(detection)
        all_detections.extend(detections)
    
    # Update job
    await db.jobs.update_one(
        {"id": job_id},
        {"$set": {
            "filesCount": len(uploaded_files),
            "status": "processing",
            "detectionCount": len(all_detections)
        }}
    )
    
    return {
        "message": f"Uploaded {len(uploaded_files)} files",
        "filesCount": len(uploaded_files),
        "detectionCount": len(all_detections)
    }

@api_router.get("/detections")
async def get_all_detections():
    detections = await db.detections.find({}, {"_id": 0}).to_list(1000)
    return detections

@api_router.get("/detections/job/{job_id}")
async def get_job_detections(job_id: str):
    detections = await db.detections.find({"jobId": job_id}, {"_id": 0}).to_list(1000)
    return detections

@api_router.post("/reports/generate/{job_id}")
async def generate_report(job_id: str):
    job = await db.jobs.find_one({"id": job_id})
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")
    
    detections = await db.detections.find({"jobId": job_id}, {"_id": 0}).to_list(1000)
    
    report_id = str(uuid.uuid4())
    pdf_path, checklist = generate_pdf_report(job, detections, report_id)
    csv_path = generate_csv_report(job, detections, checklist, report_id)
    
    report_dict = {
        "id": report_id,
        "jobId": job_id,
        "generatedAt": datetime.now(timezone.utc).isoformat(),
        "pdfPath": pdf_path,
        "csvPath": csv_path,
        "checklist": checklist
    }
    
    await db.reports.insert_one(report_dict)
    
    # Update job status
    await db.jobs.update_one({"id": job_id}, {"$set": {"status": "completed"}})
    
    return Report(**report_dict)

@api_router.get("/reports/download/{report_id}/pdf")
async def download_pdf(report_id: str):
    report = await db.reports.find_one({"id": report_id})
    if not report:
        raise HTTPException(status_code=404, detail="Report not found")
    
    return FileResponse(report['pdfPath'], filename=f"road_safety_report_{report_id}.pdf")

@api_router.get("/reports/download/{report_id}/csv")
async def download_csv(report_id: str):
    report = await db.reports.find_one({"id": report_id})
    if not report:
        raise HTTPException(status_code=404, detail="Report not found")
    
    return FileResponse(report['csvPath'], filename=f"road_safety_report_{report_id}.csv")

@api_router.get("/reports/job/{job_id}")
async def get_job_reports(job_id: str):
    reports = await db.reports.find({"jobId": job_id}, {"_id": 0}).to_list(10)
    return reports

@api_router.get("/stats")
async def get_stats():
    total_jobs = await db.jobs.count_documents({})
    total_detections = await db.detections.count_documents({})
    total_reports = await db.reports.count_documents({})
    
    # Detection type breakdown
    pipeline = [
        {"$group": {"_id": "$detectionType", "count": {"$sum": 1}}},
        {"$sort": {"count": -1}}
    ]
    detection_types = await db.detections.aggregate(pipeline).to_list(20)
    
    return {
        "totalJobs": total_jobs,
        "totalDetections": total_detections,
        "totalReports": total_reports,
        "detectionTypes": detection_types
    }

app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("startup")
async def startup_db():
    # Create geospatial index for detections
    await db.detections.create_index([("coordinates", "2dsphere")])
    await db.jobs.create_index([("coordinates", "2dsphere")])
    logger.info("Database indexes created")

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()