from reportlab.lib.pagesizes import letter
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib import colors

def generate_pdf_report(report_data: dict, pdf_path: str):
    doc = SimpleDocTemplate(pdf_path, pagesize=letter,
                            rightMargin=40, leftMargin=40,
                            topMargin=40, bottomMargin=40)
    story = []
    
    styles = getSampleStyleSheet()
    
    title_style = ParagraphStyle(
        'DocTitle',
        parent=styles['Title'],
        fontName='Helvetica-Bold',
        fontSize=22,
        leading=26,
        textColor=colors.HexColor('#1E3A8A'),
        alignment=0,
        spaceAfter=15
    )
    
    h1_style = ParagraphStyle(
        'DocH1',
        parent=styles['Heading1'],
        fontName='Helvetica-Bold',
        fontSize=13,
        leading=17,
        textColor=colors.HexColor('#1E3A8A'),
        spaceBefore=12,
        spaceAfter=6,
        keepWithNext=True
    )
    
    body_style = ParagraphStyle(
        'DocBody',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=9,
        leading=13,
        textColor=colors.HexColor('#374151'),
        spaceAfter=8
    )
    
    bold_body_style = ParagraphStyle(
        'DocBodyBold',
        parent=body_style,
        fontName='Helvetica-Bold'
    )
    
    code_style = ParagraphStyle(
        'DocCode',
        parent=styles['Code'],
        fontName='Courier',
        fontSize=8,
        leading=11,
        textColor=colors.HexColor('#1F2937'),
        backColor=colors.HexColor('#F3F4F6'),
        borderColor=colors.HexColor('#E5E7EB'),
        borderWidth=0.5,
        borderPadding=4,
        spaceAfter=8
    )
    
    story.append(Paragraph("KLAUS Project Readiness Audit Report", title_style))
    story.append(Spacer(1, 5))
    
    summary = report_data["summary"]
    meta_data = [
        [Paragraph("<b>Project:</b>", body_style), Paragraph(summary["projectName"], body_style),
         Paragraph("<b>Date:</b>", body_style), Paragraph(summary["date"], body_style)],
        [Paragraph("<b>Document:</b>", body_style), Paragraph(summary["documentName"], body_style),
         Paragraph("<b>Workspace:</b>", body_style), Paragraph(summary["workspaceType"].capitalize(), body_style)],
        [Paragraph("<b>Readiness Score:</b>", body_style), Paragraph(f"<b>{summary['readinessScore']}/100</b>", bold_body_style),
         Paragraph("<b>Status:</b>", body_style), Paragraph("Ready" if summary["readinessScore"] >= 60 else "Action Required", bold_body_style)]
    ]
    meta_table = Table(meta_data, colWidths=[100, 165, 100, 165])
    meta_table.setStyle(TableStyle([
        ('GRID', (0, 0), (-1, -1), 0.5, colors.HexColor('#E5E7EB')),
        ('BACKGROUND', (0, 0), (-1, -1), colors.HexColor('#F9FAFB')),
        ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'),
        ('TOPPADDING', (0, 0), (-1, -1), 6),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 6),
    ]))
    story.append(meta_table)
    story.append(Spacer(1, 10))
    
    story.append(Paragraph("Executive Summary", h1_style))
    story.append(Paragraph(summary["executiveSummary"], body_style))
    story.append(Spacer(1, 5))
    
    stats_data = [
        [Paragraph("<b>Metric</b>", bold_body_style), Paragraph("<b>Value</b>", bold_body_style)],
        [Paragraph("Requirements Analyzed", body_style), Paragraph(str(summary["requirementsAnalyzed"]), body_style)],
        [Paragraph("Ambiguities Detected", body_style), Paragraph(str(summary["ambiguities"]), body_style)],
        [Paragraph("Contradictions Detected", body_style), Paragraph(str(summary["contradictions"]), body_style)],
        [Paragraph("Missing Components Identified", body_style), Paragraph(str(summary["missingComponents"]), body_style)]
    ]
    if summary["workspaceType"] == "enterprise":
        stats_data.append([Paragraph("Experts Identified", body_style), Paragraph(str(summary["expertsFound"]), body_style)])
        stats_data.append([Paragraph("Knowledge Dependency Alerts", body_style), Paragraph(str(summary["dependencies"]), body_style)])
        
    stats_table = Table(stats_data, colWidths=[220, 80])
    stats_table.setStyle(TableStyle([
        ('LINEBELOW', (0, 0), (-1, -1), 0.5, colors.HexColor('#F3F4F6')),
        ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'),
        ('TOPPADDING', (0, 0), (-1, -1), 4),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 4),
    ]))
    story.append(stats_table)
    story.append(Spacer(1, 15))
    
    story.append(Paragraph("Evidence Trail and Recommendations", h1_style))
    
    trail_headers = ["Finding", "Evidence Clause", "Source", "Reasoning & Recommended Action"]
    trail_rows = [[Paragraph(f"<b>{h}</b>", bold_body_style) for h in trail_headers]]
    
    for f in report_data["findings"]:
        finding_text = f"<b>{f['findingTitle']}</b><br/><font color='#2563EB'>({f['type'].capitalize()})</font>"
        reasoning_rec = f"<b>Reasoning:</b> {f['reasoning']}<br/><br/><b>Action Required:</b> {f['recommendedAction']}"
        
        trail_rows.append([
            Paragraph(finding_text, body_style),
            Paragraph(f"\"{f['requirement']}\"", code_style),
            Paragraph(f['source'], body_style),
            Paragraph(reasoning_rec, body_style)
        ])
        
    trail_table = Table(trail_rows, colWidths=[90, 130, 70, 240])
    trail_table.setStyle(TableStyle([
        ('GRID', (0, 0), (-1, -1), 0.5, colors.HexColor('#D1D5DB')),
        ('BACKGROUND', (0, 0), (-1, 0), colors.HexColor('#E5E7EB')),
        ('VALIGN', (0, 0), (-1, -1), 'TOP'),
        ('TOPPADDING', (0, 0), (-1, -1), 6),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 6),
    ]))
    story.append(trail_table)
    
    doc.build(story)
