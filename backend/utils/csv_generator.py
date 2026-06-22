import os
import csv

DEMO_DATA_DIR = "backend/demo_data"

def ensure_demo_data_directory():
    os.makedirs(DEMO_DATA_DIR, exist_ok=True)

def generate_student_projects():
    path = os.path.join(DEMO_DATA_DIR, "student_projects.csv")
    if os.path.exists(path):
        return
    
    headers = ["project_name", "domain", "description", "tech_stack"]
    rows = [
        ["Smart Parking System", "IoT / Urban Logistics", "IoT-enabled parking reservation platform tracking slots via telemetry and microservices.", "React, FastAPI, PostgreSQL"],
        ["Hospital Management System", "Healthcare", "Patient portal, dynamic booking queue system, and EHR record storage synchronization.", "React, Django, MySQL"],
        ["Food Delivery App", "Logistics / E-Commerce", "Real-time order dispatch and driver tracking map systems on React Native and Node.js.", "Angular, NodeJS, MongoDB"],
        ["AI Resume Screener", "Human Resources / ML", "NLP parsing interface scanning uploaded PDF CVs against benchmark job scopes.", "React, Flask, PyTorch"],
        ["Inventory Management System", "Retail / Supply Chain", "Live inventory tracker managing stocks, alerts triggers, and barcode checkins.", "Vue, Express, PostgreSQL"],
        ["E Learning Platform", "Education", "Video stream dispatcher and student progress dashboard recording test metrics.", "React, NestJS, MongoDB"]
    ]
    
    with open(path, mode="w", newline="", encoding="utf-8") as f:
        writer = csv.writer(f)
        writer.writerow(headers)
        writer.writerows(rows)
    print(f"Generated {path}")

def generate_reusable_components():
    path = os.path.join(DEMO_DATA_DIR, "reusable_components.csv")
    if os.path.exists(path):
        return
        
    headers = ["component_name", "category", "description"]
    rows = [
        ["JWT Authentication", "Security", "Middleware handler parsing authorization headers and verifying HS256 signatures."],
        ["Payment Gateway Integration", "Payments", "API integration adapter processing checkout configurations via Stripe and PayPal."],
        ["QR Authentication", "Security", "Security helper module rendering encrypted verification ticket matrices."],
        ["Notification Service", "Communication", "RabbitMQ consumer sending automated email triggers and SMS notifications."],
        ["Booking Service", "Scheduling", "Scheduler engine blocking concurrent database record lock writes to prevent double-booking."],
        ["Recommendation Engine", "Machine Learning", "Dynamic cosine-similarity model suggesting related catalog assets based on search logs."],
        ["Invoice Generator", "Finance", "Scheduled batch processor compiling transaction receipts and exporting PDF templates."]
    ]
    
    with open(path, mode="w", newline="", encoding="utf-8") as f:
        writer = csv.writer(f)
        writer.writerow(headers)
        writer.writerows(rows)
    print(f"Generated {path}")

def generate_reference_architectures():
    path = os.path.join(DEMO_DATA_DIR, "reference_architectures.csv")
    if os.path.exists(path):
        return
        
    headers = ["name", "frontend", "backend", "database", "deployment"]
    rows = [
        ["Modern SaaS", "React", "FastAPI", "PostgreSQL", "Docker"],
        ["Healthcare System", "React", "Django", "MySQL", "AWS"],
        ["IoT Platform", "Angular", "NodeJS", "MongoDB", "Azure"]
    ]
    
    with open(path, mode="w", newline="", encoding="utf-8") as f:
        writer = csv.writer(f)
        writer.writerow(headers)
        writer.writerows(rows)
    print(f"Generated {path}")

def generate_github_repositories():
    path = os.path.join(DEMO_DATA_DIR, "github_repositories.csv")
    if os.path.exists(path):
        return
        
    headers = ["repo_name", "description", "language", "stars", "created_year"]
    rows = [
        ["Unified Payments Platform", "Payment gateway and refund services", "Python", 120, 2023],
        ["Wallet Management System", "Digital wallet", "Java", 75, 2022],
        ["Fraud Detection Engine", "Transaction anomaly detection", "Python", 95, 2024]
    ]
    
    with open(path, mode="w", newline="", encoding="utf-8") as f:
        writer = csv.writer(f)
        writer.writerow(headers)
        writer.writerows(rows)
    print(f"Generated {path}")

def generate_github_contributors():
    path = os.path.join(DEMO_DATA_DIR, "github_contributors.csv")
    if os.path.exists(path):
        return
        
    headers = ["repo_name", "contributor", "commits", "pr_reviews", "projects"]
    rows = [
        ["Unified Payments Platform", "Rahul Sharma", 87, 42, 4],
        ["Unified Payments Platform", "Priya Singh", 6, 8, 1],
        ["Unified Payments Platform", "Anita Verma", 3, 4, 1],
        ["Wallet Management System", "Karan Gupta", 54, 23, 3],
        ["Fraud Detection Engine", "Neha Jain", 71, 37, 4],
        ["Wallet Management System", "Anita Verma", 12, 5, 2] # Add Anita to wallet to test multiple mappings
    ]
    
    with open(path, mode="w", newline="", encoding="utf-8") as f:
        writer = csv.writer(f)
        writer.writerow(headers)
        writer.writerows(rows)
    print(f"Generated {path}")

def generate_jira_projects():
    path = os.path.join(DEMO_DATA_DIR, "jira_projects.csv")
    if os.path.exists(path):
        return
        
    headers = ["project_name", "description", "status", "start_year"]
    rows = [
        ["Payment Gateway Modernization", "Upgrade payment infrastructure", "Completed", 2024],
        ["Wallet Revamp", "Improve wallet scalability", "Completed", 2023],
        ["Fraud Prevention Initiative", "Real time fraud monitoring", "In Progress", 2025]
    ]
    
    with open(path, mode="w", newline="", encoding="utf-8") as f:
        writer = csv.writer(f)
        writer.writerow(headers)
        writer.writerows(rows)
    print(f"Generated {path}")

def generate_jira_epics():
    path = os.path.join(DEMO_DATA_DIR, "jira_epics.csv")
    if os.path.exists(path):
        return
        
    headers = ["project_name", "epic_name"]
    rows = [
        ["Payment Gateway Modernization", "Refund Workflow"],
        ["Payment Gateway Modernization", "Invoice Service"],
        ["Wallet Revamp", "Balance Synchronization"]
    ]
    
    with open(path, mode="w", newline="", encoding="utf-8") as f:
        writer = csv.writer(f)
        writer.writerow(headers)
        writer.writerows(rows)
    print(f"Generated {path}")

def generate_jira_stories():
    path = os.path.join(DEMO_DATA_DIR, "jira_stories.csv")
    if os.path.exists(path):
        return
        
    headers = ["epic_name", "story", "status"]
    rows = [
        ["Refund Workflow", "Refund API", "Done"],
        ["Refund Workflow", "Retry Mechanism", "Done"],
        ["Invoice Service", "Generate Invoice API", "Done"],
        ["Balance Synchronization", "Wallet History API", "Done"]
    ]
    
    with open(path, mode="w", newline="", encoding="utf-8") as f:
        writer = csv.writer(f)
        writer.writerow(headers)
        writer.writerows(rows)
    print(f"Generated {path}")

def generate_confluence_documents():
    path = os.path.join(DEMO_DATA_DIR, "confluence_documents.csv")
    if os.path.exists(path):
        return
        
    headers = ["title", "summary"]
    rows = [
        ["Refund Processing Architecture", "Retry strategy for failed refunds during traffic peaks."],
        ["Payment Gateway Design", "Architecture for payment routing routing paths and acquire integration."],
        ["Risk Scoring Framework", "Fraud detection pipeline computing transaction anomaly thresholds."]
    ]
    
    with open(path, mode="w", newline="", encoding="utf-8") as f:
        writer = csv.writer(f)
        writer.writerow(headers)
        writer.writerows(rows)
    print(f"Generated {path}")

def generate_all_demo_data():
    ensure_demo_data_directory()
    generate_student_projects()
    generate_reusable_components()
    generate_reference_architectures()
    generate_github_repositories()
    generate_github_contributors()
    generate_jira_projects()
    generate_jira_epics()
    generate_jira_stories()
    generate_confluence_documents()
    print("All backend demo CSVs are verified and generated.")
