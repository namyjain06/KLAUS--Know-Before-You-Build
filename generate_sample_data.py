import os
import csv
import zipfile

def create_directory_structure():
    directories = [
        "sample_data/enterprise/tcs/confluence",
        "sample_data/enterprise/google/confluence",
        "sample_data/student",
        "sample_data/test_requirements"
    ]
    for directory in directories:
        os.makedirs(directory, exist_ok=True)
        print(f"Created directory: {directory}")

def write_tcs_data():
    # 1. GitHub Export
    github_csv_path = "sample_data/enterprise/tcs/github_export.csv"
    github_data = [
        ["repository_name", "description", "contributor", "commits", "pull_requests", "prs_reviewed", "technologies", "reusable_assets"],
        ["Unified Payments Platform", "Core enterprise-grade payment gateway processing credit cards and bank transfers.", "Rahul Sharma", "87", "14", "42", "Java, Spring Boot, PostgreSQL", "Refund Service, Invoice Module, Transaction Logger"],
        ["Unified Payments Platform", "Core enterprise-grade payment gateway processing credit cards and bank transfers.", "Priya Patel", "6", "2", "1", "Java, Spring Boot, PostgreSQL", "Refund Service, Invoice Module, Transaction Logger"],
        ["Unified Payments Platform", "Core enterprise-grade payment gateway processing credit cards and bank transfers.", "Anita Desai", "3", "1", "0", "Java, Spring Boot, PostgreSQL", "Refund Service, Invoice Module, Transaction Logger"],
        ["Retail Logistics Tracker", "Real-time tracking of supply chain operations and fleet telemetry.", "Priya Patel", "45", "10", "12", "Go, gRPC, Redis, Kafka", "Telemetry Consumer, Route Optimizer"],
        ["Retail Logistics Tracker", "Real-time tracking of supply chain operations and fleet telemetry.", "Amit Verma", "38", "8", "6", "Go, gRPC, Redis, Kafka", "Telemetry Consumer, Route Optimizer"],
        ["Retail Logistics Tracker", "Real-time tracking of supply chain operations and fleet telemetry.", "Anita Desai", "5", "1", "1", "Go, gRPC, Redis, Kafka", "Telemetry Consumer, Route Optimizer"],
        ["Core Banking System", "High-security core ledger for transaction processing and vault balance tracking.", "Anita Desai", "120", "25", "30", "C++, Oracle DB, Linux", "Ledger Auditor, Vault Crypt"],
        ["Core Banking System", "High-security core ledger for transaction processing and vault balance tracking.", "Rahul Sharma", "15", "3", "15", "C++, Oracle DB, Linux", "Ledger Auditor, Vault Crypt"],
        ["Core Banking System", "High-security core ledger for transaction processing and vault balance tracking.", "Vikram Singh", "4", "0", "0", "C++, Oracle DB, Linux", "Ledger Auditor, Vault Crypt"],
        ["Customer Support Bot", "NLP-powered chatbot handling tier-1 customer inquiries.", "Vikram Singh", "60", "12", "8", "Python, FastAPI, PyTorch", "Intent Classifier, Session Cache"],
        ["Customer Support Bot", "NLP-powered chatbot handling tier-1 customer inquiries.", "Priya Patel", "8", "2", "2", "Python, FastAPI, PyTorch", "Intent Classifier, Session Cache"],
        ["Billing and Invoicing Engine", "Batch utility for high-volume customer invoice generation and PDF exports.", "Rahul Sharma", "30", "5", "10", "Java, Spring Batch, AWS S3", "PDF Generator, Batch Retry Policy"],
        ["Billing and Invoicing Engine", "Batch utility for high-volume customer invoice generation and PDF exports.", "Amit Verma", "25", "4", "2", "Java, Spring Batch, AWS S3", "PDF Generator, Batch Retry Policy"]
    ]
    with open(github_csv_path, mode='w', newline='', encoding='utf-8') as f:
        writer = csv.writer(f)
        writer.writerows(github_data)
    print(f"Wrote {github_csv_path}")

    # 2. Jira Export
    jira_csv_path = "sample_data/enterprise/tcs/jira_export.csv"
    jira_data = [
        ["project_name", "epic_name", "issue_type", "summary", "description", "assignee", "status", "resolution_date"],
        ["Payment Gateway Modernization", "Refund Workflow", "Story", "Generate Refund Invoice API", "Develop REST API endpoint to generate PDF invoices for processed refunds.", "Rahul Sharma", "Closed", "2026-04-12"],
        ["Payment Gateway Modernization", "Refund Workflow", "Task", "Configure Refund Retries", "Setup automated retry mechanism for failed refund requests during peak traffic.", "Rahul Sharma", "Closed", "2026-04-15"],
        ["Payment Gateway Modernization", "Refund Workflow", "Bug", "Fix Refund Peak Traffic Failures", "Refunds failed during peak traffic due to database lock escalation. Solved by decoupling database updates using RabbitMQ/SQS.", "Rahul Sharma", "Closed", "2026-05-01"],
        ["Payment Gateway Modernization", "Transaction Security", "Story", "Risk Scoring Integration", "Integrate real-time fraud checking and risk scoring engine to analyze credit cards.", "Priya Patel", "Closed", "2026-05-10"],
        ["Retail Logistics", "Fleet Telemetry", "Story", "Telemetry Consumer", "Write Kafka consumer to process GPS coordinates from 10k trucks simultaneously.", "Priya Patel", "Closed", "2026-05-20"],
        ["Retail Logistics", "Route Optimization", "Story", "Route Calculator", "Implement Dijkstra-based route planner for delivery vehicles.", "Amit Verma", "Closed", "2026-05-25"],
        ["Core Banking", "Security Audit", "Story", "Ledger Cryptographic Audit", "Implement Merkle tree verification of the transaction ledger to prevent tampering.", "Anita Desai", "Closed", "2026-06-05"],
        ["Customer Support", "AI Assistant", "Story", "Context Memory Retention", "Implement Redis cache to persist user session context up to 30 minutes in FastAPI.", "Vikram Singh", "Closed", "2026-06-12"]
    ]
    with open(jira_csv_path, mode='w', newline='', encoding='utf-8') as f:
        writer = csv.writer(f)
        writer.writerows(jira_data)
    print(f"Wrote {jira_csv_path}")

    # 3. Confluence Documents
    conf_docs = {
        "sample_data/enterprise/tcs/confluence/refund_processing_architecture.txt": (
            "Title: Refund Processing Architecture\n"
            "Document ID: CONF-TCS-001\n"
            "Last Modified: 2026-04-20\n"
            "Author: Rahul Sharma\n\n"
            "Overview:\n"
            "This document outlines the architecture for the Refund Processing flow in the Unified Payments Platform.\n\n"
            "Architecture Details:\n"
            "1. Entry Point: The refund request is received via `/api/v1/refunds` and authenticated.\n"
            "2. Queue Decoupling: To avoid overloading the transactional database under peak loads, all refund requests are pushed to a RabbitMQ queue (`payment.refunds`).\n"
            "3. Retry Mechanism: During peak traffic events (such as end-of-month sales or flash sales), downstream bank APIs occasionally time out. To mitigate this, a retry policy is implemented using exponential backoff (initial delay: 2s, factor: 2, max retries: 5). If all retries fail, the transaction is marked as FAILED and pushed to a Dead Letter Queue (DLQ) for manual reconciliation.\n"
            "4. Database Logs: A dedicated transaction logger records every phase of the refund state.\n\n"
            "Lessons Learned / Production Notes:\n"
            "- IMPORTANT: An earlier implementation lacked a queue and directly updated the relational database. This caused deadlocks during peak traffic when refund volume exceeded 200 requests/sec. Implementing RabbitMQ decoupling solved the database saturation issues.\n"
            "- Always implement a retry mechanism with jitter to prevent thundering herd problems on downstream banking endpoints.\n"
        ),
        "sample_data/enterprise/tcs/confluence/payment_gateway_design.txt": (
            "Title: Payment Gateway Design\n"
            "Document ID: CONF-TCS-002\n"
            "Last Modified: 2026-03-15\n"
            "Author: Rahul Sharma\n\n"
            "Overview:\n"
            "Design document for the Unified Payments Platform core transaction processing engine.\n\n"
            "Key Modules:\n"
            "1. Core Payment Processor: Integrates with major acquiring networks. Written in Java Spring Boot.\n"
            "2. Invoice Module: Handles automatic invoice generation post-authorization.\n"
            "3. Refund Service: Coordinates refund lifecycle.\n"
            "4. Transaction Logger: Low-latency audit trail recorder.\n\n"
            "Security Standards:\n"
            "- PCI-DSS compliant tokenization.\n"
            "- SSL/TLS for all transit data.\n"
            "- API requests must contain a valid HMAC-SHA256 signature in headers.\n"
        ),
        "sample_data/enterprise/tcs/confluence/risk_scoring_framework.txt": (
            "Title: Risk Scoring Framework\n"
            "Document ID: CONF-TCS-003\n"
            "Last Modified: 2026-05-05\n"
            "Author: Anita Desai\n\n"
            "Overview:\n"
            "Describes the fraud detection and risk scoring framework applied to transactions before forwarding to payment networks.\n\n"
            "Details:\n"
            "- Every transaction undergoes evaluation by the Risk Scoring Engine.\n"
            "- The engine computes a score from 0 (Safe) to 100 (High Risk) based on user IP geolocation, card origin, transaction frequency, and amount velocity.\n"
            "- Any transaction scoring above 75 is automatically flagged for 2FA validation (3D Secure).\n"
            "- Transactions scoring above 95 are instantly rejected.\n"
        )
    }

    for path, content in conf_docs.items():
        with open(path, mode='w', encoding='utf-8') as f:
            f.write(content)
        print(f"Wrote {path}")

def write_google_data():
    # 1. GitHub Export
    github_csv_path = "sample_data/enterprise/google/github_export.csv"
    github_data = [
        ["repository_name", "description", "contributor", "commits", "pull_requests", "prs_reviewed", "technologies", "reusable_assets"],
        ["Google Pay Integration", "Next-generation payment integration APIs for Google Workspace and Android Pay.", "John Doe", "120", "22", "50", "Go, Protocol Buffers, Spanner", "Payment API Stub, Auth Token Interceptor"],
        ["Google Pay Integration", "Next-generation payment integration APIs for Google Workspace and Android Pay.", "Sarah Connor", "10", "3", "15", "Go, Protocol Buffers, Spanner", "Payment API Stub, Auth Token Interceptor"],
        ["Google Pay Integration", "Next-generation payment integration APIs for Google Workspace and Android Pay.", "David Chen", "5", "1", "1", "Go, Protocol Buffers, Spanner", "Payment API Stub, Auth Token Interceptor"],
        ["YouTube Creator Analytics", "High-performance real-time analytical dashboards and metrics pipeline.", "Sarah Connor", "85", "18", "30", "C++, Apache Beam, BigQuery", "Realtime Aggregator, Pivot Matrix"],
        ["YouTube Creator Analytics", "High-performance real-time analytical dashboards and metrics pipeline.", "Elena Rostova", "40", "10", "8", "C++, Apache Beam, BigQuery", "Realtime Aggregator, Pivot Matrix"],
        ["Google Cloud Logger", "High-throughput structured logging library with local buffering and cloud syncer.", "David Chen", "95", "20", "25", "Go, gRPC, PubSub", "Buffered Exporter, JSON formatter"],
        ["Google Cloud Logger", "High-throughput structured logging library with local buffering and cloud syncer.", "John Doe", "5", "1", "0", "Go, gRPC, PubSub", "Buffered Exporter, JSON formatter"],
        ["Smart Bidding Engine", "Machine learning system optimizing Google Ads bids dynamically using context features.", "Alex Mercer", "110", "32", "45", "C++, Python, TensorFlow", "Feature Extractor, Model Warmup Hook"],
        ["Smart Bidding Engine", "Machine learning system optimizing Google Ads bids dynamically using context features.", "Sarah Connor", "12", "2", "8", "C++, Python, TensorFlow", "Feature Extractor, Model Warmup Hook"],
        ["Ad Exchange Protocol", "Ultra-low latency real-time bidding exchange matching publishers and advertisers.", "Elena Rostova", "75", "15", "20", "C++, gRPC, Shared Memory", "RTB Serializer, Bidding Engine Core"],
        ["Ad Exchange Protocol", "Ultra-low latency real-time bidding exchange matching publishers and advertisers.", "Alex Mercer", "50", "11", "10", "C++, gRPC, Shared Memory", "RTB Serializer, Bidding Engine Core"]
    ]
    with open(github_csv_path, mode='w', newline='', encoding='utf-8') as f:
        writer = csv.writer(f)
        writer.writerows(github_data)
    print(f"Wrote {github_csv_path}")

    # 2. Jira Export
    jira_csv_path = "sample_data/enterprise/google/jira_export.csv"
    jira_data = [
        ["project_name", "epic_name", "issue_type", "summary", "description", "assignee", "status", "resolution_date"],
        ["Google Pay API", "Payment Pipelines", "Story", "Implement Android Tap-to-Pay API", "Integrate NFC credential exchange and secure element APIs.", "John Doe", "Closed", "2026-03-10"],
        ["Google Pay API", "Payment Pipelines", "Task", "Write Payment API Mock Stub", "Create local stub server for mocking credit card processor API responses.", "John Doe", "Closed", "2026-03-18"],
        ["YouTube Creator", "Metrics Aggregation", "Story", "Create Realtime Views Aggregator", "Build Apache Beam batch/stream job to aggregate YouTube views in 5-second intervals.", "Sarah Connor", "Closed", "2026-04-05"],
        ["Google Cloud Logger", "SDK Scaffolding", "Story", "Implement Log Buffer Queue", "Build lock-free ring buffer for log messages to prevent blocking the main thread.", "David Chen", "Closed", "2026-04-20"],
        ["Smart Bidding ML", "Model Integration", "Story", "TensorFlow Model Warmup", "Add model warmup runs on startup to avoid initial latency spike (cold start) during inference.", "Alex Mercer", "Closed", "2026-05-15"],
        ["Ad Exchange RTB", "Low Latency RTB", "Story", "Ultra Low Latency RTB Exchange", "Achieve sub-10ms match time using shared memory ring buffers.", "Elena Rostova", "Closed", "2026-05-30"],
        ["Ad Exchange RTB", "Low Latency RTB", "Bug", "Fix Thread Lock Contention in RTB", "RTB threads blocking during high transaction volumes. Solved by replacing mutex locks with atomic spinlocks.", "Alex Mercer", "Closed", "2026-06-02"]
    ]
    with open(jira_csv_path, mode='w', newline='', encoding='utf-8') as f:
        writer = csv.writer(f)
        writer.writerows(jira_data)
    print(f"Wrote {jira_csv_path}")

    # 3. Confluence Documents
    conf_docs = {
        "sample_data/enterprise/google/confluence/ad_exchange_architecture.txt": (
            "Title: Ad Exchange Protocol & Architecture\n"
            "Document ID: CONF-GOOG-001\n"
            "Last Modified: 2026-05-10\n"
            "Author: Elena Rostova\n\n"
            "Overview:\n"
            "Technical architecture for the ultra-low latency Google Ad Exchange RTB system.\n\n"
            "Key Design Patterns:\n"
            "1. Low Latency: Our hard constraint is that the entire bidding auction must complete in under 50ms (including network roundtrip).\n"
            "2. Shared Memory: Communication between the intake network thread and the bidding logic workers is handled via lock-free shared memory rings.\n"
            "3. Thread Contention: Standard OS mutexes are too slow. We use atomic compare-and-swap (CAS) spinlocks for synchronization.\n\n"
            "Lessons Learned:\n"
            "- Thread lock contention can kill throughput. When we deployed standard mutex locks, latency spiked to 200ms during peak advertising hours. Replacing them with atomic spinlocks brought 99th percentile latency down to 4ms.\n"
        ),
        "sample_data/enterprise/google/confluence/cloud_logger_design.txt": (
            "Title: Google Cloud Logger Design Document\n"
            "Document ID: CONF-GOOG-002\n"
            "Last Modified: 2026-04-02\n"
            "Author: David Chen\n\n"
            "Overview:\n"
            "Design specifications for the client-side Cloud Logging library.\n\n"
            "Buffer Details:\n"
            "- The logger must not introduce latency to the main application path.\n"
            "- All logs are written to an in-memory ring buffer (default capacity: 10,000 items).\n"
            "- A background worker flushes the buffer to Google Cloud PubSub every 500ms or when the buffer is 80% full.\n"
            "- Under heavy load, if the buffer fills up completely, a policy must decide whether to drop logs or block the caller. By default, it drops logs and increments a `dropped_logs` metric to prevent application lockup.\n"
        ),
        "sample_data/enterprise/google/confluence/smart_bidding_minutes.txt": (
            "Title: Smart Bidding Engine - Post-Mortem & Meeting Minutes\n"
            "Document ID: CONF-GOOG-003\n"
            "Last Modified: 2026-05-22\n"
            "Author: Alex Mercer\n\n"
            "Participants: Alex Mercer, Sarah Connor, Elena Rostova\n\n"
            "Discussion:\n"
            "1. ML Inference Latency: On startup, the first few hundred prediction requests experienced response times of >100ms.\n"
            "   - Root Cause: JIT compilation and TensorFlow model graph loading (cold start).\n"
            "   - Solution: Implemented a Model Warmup Hook that runs 500 synthetic prediction requests through the model before marking the service as healthy.\n"
            "2. Feature Store Syncer: Optimized the gRPC feature synchronization pipeline.\n"
        )
    }

    for path, content in conf_docs.items():
        with open(path, mode='w', encoding='utf-8') as f:
            f.write(content)
        print(f"Wrote {path}")

def write_student_data():
    github_csv_path = "sample_data/student/public_github_export.csv"
    github_data = [
        ["repository_name", "description", "contributor", "commits", "pull_requests", "prs_reviewed", "technologies", "reusable_assets"],
        ["open-payment-sdk", "An open-source payment SDK wrapper integrating Stripe and PayPal for quick setups.", "DevXYZ", "40", "8", "12", "TypeScript, Node.js", "payment-widget, stripe-adapter"],
        ["open-payment-sdk", "An open-source payment SDK wrapper integrating Stripe and PayPal for quick setups.", "CodeMaster", "5", "1", "1", "TypeScript, Node.js", "payment-widget, stripe-adapter"],
        ["react-billing-dashboard", "Interactive React dashboard UI displaying invoice logs and monthly sales graphs.", "FrontendGamer", "70", "15", "10", "JavaScript, React, TailwindCSS", "InvoiceTable, LineChartWidget"],
        ["react-billing-dashboard", "Interactive React dashboard UI displaying invoice logs and monthly sales graphs.", "DevXYZ", "10", "2", "2", "JavaScript, React, TailwindCSS", "InvoiceTable, LineChartWidget"],
        ["auth-security-guard", "Lightweight authentication library providing JWT tokens, session security, and OAuth integrations.", "SecWizard", "90", "14", "35", "Go, JWT, OAuth2", "AuthMiddleware, JWTVerifier"],
        ["node-simple-logger", "Basic console JSON logger with colorized stdout outputs and simple file writer.", "CodeMaster", "30", "5", "3", "JavaScript, Node.js", "ConsoleWriter, FileRotator"]
    ]
    with open(github_csv_path, mode='w', newline='', encoding='utf-8') as f:
        writer = csv.writer(f)
        writer.writerows(github_data)
    print(f"Wrote {github_csv_path}")

def write_srs_templates():
    srs_1 = (
        "SOFTWARE REQUIREMENTS SPECIFICATION (SRS)\n"
        "PROJECT: Smart Payment Gateway Platform\n"
        "VERSION: 1.0.0\n"
        "DATE: 2026-06-20\n\n"
        "1. INTRODUCTION\n"
        "This document specifies the functional and non-functional requirements for the Smart Payment Gateway Platform. The platform provides merchants with transaction authorization, invoicing, refunds, and user account management.\n\n"
        "2. CORE MODULES\n\n"
        "2.1 Payment Gateway & Authorization\n"
        "- REQ-PG-001: The system shall process credit card payments including Visa, MasterCard, and American Express.\n"
        "- REQ-PG-002: System should be fast. Users must not experience delays during checkout.\n"
        "- REQ-PG-003: The payment engine must operate under an offline mode to allow queuing transactions when internet connections are lost.\n"
        "- REQ-PG-004: Internet is mandatory for all transaction steps. No operation can proceed without active connection to acquiring bank endpoints.\n\n"
        "2.2 Refund Processing\n"
        "- REQ-RF-001: Merchants shall be able to initiate full or partial refunds for completed transactions.\n"
        "- REQ-RF-002: Refunds must be processed within a workflow that logs historical reasons and updates bank balances.\n\n"
        "2.3 Invoice Generation\n"
        "- REQ-INV-001: The platform shall automatically generate a PDF invoice upon successful completion of a payment.\n"
        "- REQ-INV-002: Invoices must be sent to customer emails and made available in the merchant portal.\n\n"
        "2.4 User Accounts & Security\n"
        "- REQ-SEC-001: Users must register with a username and password.\n"
        "- REQ-SEC-002: The system shall support a Password Reset feature. When users forget their password, they can trigger a reset link from the login page.\n"
    )

    srs_2 = (
        "SOFTWARE REQUIREMENTS SPECIFICATION (SRS)\n"
        "PROJECT: E-Commerce Shopping Cart System\n"
        "VERSION: 1.0.0\n"
        "DATE: 2026-06-20\n\n"
        "1. SYSTEM OVERVIEW\n"
        "This specification outlines the requirements for an open-source E-Commerce Shopping Cart System.\n\n"
        "2. SYSTEM REQUIREMENTS\n\n"
        "2.1 Product Catalog\n"
        "- REQ-CAT-001: Users must be able to search and browse products.\n"
        "- REQ-CAT-002: Searching should be extremely quick to maximize user retention.\n"
        "- REQ-CAT-003: The database will only sync products online in real-time.\n"
        "- REQ-CAT-004: Supports fully offline local catalog searches using locally cached SQLite DB.\n\n"
        "2.2 Shopping Cart & Checkout\n"
        "- REQ-CRT-001: Users can add items to the cart, modify quantities, and remove items.\n"
        "- REQ-CRT-002: The checkout flow must calculate sales tax and shipping cost automatically.\n"
        "- REQ-CRT-003: The cart must integrate with an external payment gateway.\n\n"
        "2.3 Authentication & Authorization\n"
        "- REQ-ATH-001: Customer registration and login portal.\n"
        "- REQ-ATH-002: Customer login password reset.\n"
    )

    with open("sample_data/test_requirements/srs_smart_payment_gateway.txt", mode='w', encoding='utf-8') as f:
        f.write(srs_1)
    print("Wrote sample_data/test_requirements/srs_smart_payment_gateway.txt")

    with open("sample_data/test_requirements/srs_e_commerce_cart.txt", mode='w', encoding='utf-8') as f:
        f.write(srs_2)
    print("Wrote sample_data/test_requirements/srs_e_commerce_cart.txt")

def create_zip_archive():
    zip_filename = "sample_data.zip"
    source_dir = "sample_data"
    with zipfile.ZipFile(zip_filename, 'w', zipfile.ZIP_DEFLATED) as zipf:
        for root, dirs, files in os.walk(source_dir):
            for file in files:
                file_path = os.path.join(root, file)
                # Keep directory structure inside zip
                arcname = os.path.relpath(file_path, os.path.dirname(source_dir))
                zipf.write(file_path, arcname)
    print(f"Successfully zipped all sample data into {zip_filename}")

if __name__ == "__main__":
    create_directory_structure()
    write_tcs_data()
    write_google_data()
    write_student_data()
    write_srs_templates()
    create_zip_archive()
