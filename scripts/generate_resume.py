import os
from reportlab.lib.pagesizes import letter
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, HRFlowable, Table, TableStyle
from reportlab.lib import colors

def generate_pdf():
    pdf_path = os.path.join("public", "Neel_Kamal_Resume.pdf")
    doc = SimpleDocTemplate(
        pdf_path,
        pagesize=letter,
        leftMargin=36,
        rightMargin=36,
        topMargin=36,
        bottomMargin=36
    )

    styles = getSampleStyleSheet()
    
    # Custom Styles
    name_style = ParagraphStyle(
        'DocTitle',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=20,
        leading=24,
        textColor=colors.HexColor('#0f172a'),
        alignment=1
    )
    
    contact_style = ParagraphStyle(
        'Contact',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8.5,
        leading=11,
        textColor=colors.HexColor('#334155'),
        alignment=1
    )
    
    section_heading = ParagraphStyle(
        'SectionHeading',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=11,
        leading=14,
        textColor=colors.HexColor('#0f172a'),
        spaceBefore=6,
        spaceAfter=2
    )
    
    body_bold = ParagraphStyle(
        'BodyBold',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=9.5,
        leading=12,
        textColor=colors.HexColor('#0f172a')
    )
    
    body_text = ParagraphStyle(
        'BodyText',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8.5,
        leading=11.5,
        textColor=colors.HexColor('#334155')
    )
    
    bullet_text = ParagraphStyle(
        'BulletText',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8.5,
        leading=11.5,
        textColor=colors.HexColor('#334155'),
        leftIndent=12,
        firstLineIndent=-8
    )

    story = []

    # Header
    story.append(Paragraph("NEEL KAMAL", name_style))
    story.append(Spacer(1, 3))
    story.append(Paragraph("+91 9928203525 &nbsp;•&nbsp; Kota, Rajasthan, India", contact_style))
    story.append(Paragraph("neelkamalk199@gmail.com &nbsp;|&nbsp; linkedin.com/in/neelkamal-kumar &nbsp;|&nbsp; github.com/Neelkamal-dev &nbsp;|&nbsp; LeetCode", contact_style))
    story.append(Spacer(1, 6))

    def add_section(title):
        story.append(Paragraph(title.upper(), section_heading))
        story.append(HRFlowable(width="100%", thickness=0.8, color=colors.HexColor('#0f172a'), spaceBefore=1, spaceAfter=4))

    # Experience
    add_section("Experience")
    
    # Exp 1
    t1 = Table([
        [Paragraph("<b>SoftSensor AI</b>", body_bold), Paragraph("May 2026 – Jun 2026", ParagraphStyle('R1', parent=body_bold, alignment=2))],
        [Paragraph("<i>Software Developer Intern</i>", body_text), Paragraph("<i>Remote</i>", ParagraphStyle('R2', parent=body_text, alignment=2))]
    ], colWidths=[380, 160])
    t1.setStyle(TableStyle([('VALIGN', (0,0), (-1,-1), 'TOP'), ('BOTTOMPADDING', (0,0), (-1,-1), 1), ('TOPPADDING', (0,0), (-1,-1), 0)]))
    story.append(t1)
    story.append(Paragraph("• Collaborated in a two-member development team to design and build scalable full-stack web applications following Agile practices.", bullet_text))
    story.append(Paragraph("• Developed REST APIs, implemented secure JWT authentication, and integrated real-time communication using Socket.IO.", bullet_text))
    story.append(Paragraph("• Worked across the complete SDLC including database design, feature development, testing, debugging, and deployment.", bullet_text))
    story.append(Spacer(1, 4))

    # Exp 2
    t2 = Table([
        [Paragraph("<b>Indian Railways – West Central Railway</b>", body_bold), Paragraph("Jun 2025 – Jul 2025", ParagraphStyle('R1', parent=body_bold, alignment=2))],
        [Paragraph("<i>Intern – Signaling & Telecommunication (S&T)</i>", body_text), Paragraph("<i>Kota, India</i>", ParagraphStyle('R2', parent=body_text, alignment=2))]
    ], colWidths=[380, 160])
    t2.setStyle(TableStyle([('VALIGN', (0,0), (-1,-1), 'TOP'), ('BOTTOMPADDING', (0,0), (-1,-1), 1), ('TOPPADDING', (0,0), (-1,-1), 0)]))
    story.append(t2)
    story.append(Paragraph("• Analyzed operational data to improve communication reliability and support railway signaling systems.", bullet_text))
    story.append(Paragraph("• Worked with real-world railway signaling infrastructure, networking equipment, and IT systems.", bullet_text))
    story.append(Spacer(1, 6))

    # Education
    add_section("Education")
    t_edu1 = Table([
        [Paragraph("<b>Rajasthan Technical University</b>", body_bold), Paragraph("Sep. 2023 – May 2027", ParagraphStyle('R1', parent=body_bold, alignment=2))],
        [Paragraph("B.Tech in Computer Science & Engineering | <b>CGPA: 8.74/10</b>", body_text), Paragraph("Kota, Rajasthan", ParagraphStyle('R2', parent=body_text, alignment=2))]
    ], colWidths=[380, 160])
    t_edu1.setStyle(TableStyle([('VALIGN', (0,0), (-1,-1), 'TOP'), ('BOTTOMPADDING', (0,0), (-1,-1), 1), ('TOPPADDING', (0,0), (-1,-1), 0)]))
    story.append(t_edu1)
    story.append(Spacer(1, 3))

    t_edu2 = Table([
        [Paragraph("<b>Mahatma Gandhi Govt. School</b>", body_bold), Paragraph("2022 – 2023", ParagraphStyle('R1', parent=body_bold, alignment=2))],
        [Paragraph("Senior Secondary (Class XII) | <b>Percentage: 87.40%</b>", body_text), Paragraph("Kota, Rajasthan", ParagraphStyle('R2', parent=body_text, alignment=2))]
    ], colWidths=[380, 160])
    t_edu2.setStyle(TableStyle([('VALIGN', (0,0), (-1,-1), 'TOP'), ('BOTTOMPADDING', (0,0), (-1,-1), 1), ('TOPPADDING', (0,0), (-1,-1), 0)]))
    story.append(t_edu2)
    story.append(Spacer(1, 6))

    # Projects
    add_section("Projects")
    
    # Project 1
    t_p1 = Table([
        [Paragraph("<b>Orbit - Real-Time Team Collaboration Platform</b> | <i>React, Node.js, PostgreSQL</i>", body_bold), Paragraph("<b>Code | Live</b>", ParagraphStyle('R1', parent=body_bold, alignment=2))]
    ], colWidths=[400, 140])
    t_p1.setStyle(TableStyle([('VALIGN', (0,0), (-1,-1), 'TOP'), ('BOTTOMPADDING', (0,0), (-1,-1), 1), ('TOPPADDING', (0,0), (-1,-1), 0)]))
    story.append(t_p1)
    story.append(Paragraph("• Built a production-ready collaboration platform during my Software Developer Internship at SoftSensor AI in a two-member team, featuring workspaces, Kanban boards, real-time chat, and analytics dashboards.", bullet_text))
    story.append(Paragraph("• Implemented secure JWT authentication, RBAC, Redis-backed session management, and real-time communication using Socket.IO.", bullet_text))
    story.append(Paragraph("• Optimized backend performance with Prisma ORM, PostgreSQL, Promise.all().", bullet_text))
    story.append(Spacer(1, 4))

    # Project 2
    t_p2 = Table([
        [Paragraph("<b>AI Weather Assistant</b> | <i>React 19, Vite, Tailwind CSS, Express, Gemini API</i>", body_bold), Paragraph("<b>GitHub</b>", ParagraphStyle('R1', parent=body_bold, alignment=2))]
    ], colWidths=[400, 140])
    t_p2.setStyle(TableStyle([('VALIGN', (0,0), (-1,-1), 'TOP'), ('BOTTOMPADDING', (0,0), (-1,-1), 1), ('TOPPADDING', (0,0), (-1,-1), 0)]))
    story.append(t_p2)
    story.append(Paragraph("• Built a ChatGPT-style AI assistant with Gemini API, multi-turn chat, and agentic tool execution.", bullet_text))
    story.append(Paragraph("• Developed secure backend APIs with weather integration and extensible tool registry architecture.", bullet_text))
    story.append(Paragraph("• Created responsive UI with Markdown rendering, code highlighting, chat persistence, and streaming effects.", bullet_text))
    story.append(Spacer(1, 4))

    # Project 3
    t_p3 = Table([
        [Paragraph("<b>Smart Job Application Tracker</b> | <i>Node.js, Express, MySQL</i>", body_bold), Paragraph("Jan 2026", ParagraphStyle('R1', parent=body_bold, alignment=2))]
    ], colWidths=[400, 140])
    t_p3.setStyle(TableStyle([('VALIGN', (0,0), (-1,-1), 'TOP'), ('BOTTOMPADDING', (0,0), (-1,-1), 1), ('TOPPADDING', (0,0), (-1,-1), 0)]))
    story.append(t_p3)
    story.append(Paragraph("• Developed a job application tracking system with normalized MySQL database design and REST APIs.", bullet_text))
    story.append(Paragraph("• Implemented application lifecycle management with efficient CRUD operations and status tracking.", bullet_text))
    story.append(Paragraph("• Improved query performance through SQL indexing and optimized JOIN operations.", bullet_text))
    story.append(Spacer(1, 6))

    # Skills
    add_section("Skills")
    skills_lines = [
        ("Programming Languages:", "JavaScript, C++, Python, Java, C, SQL, HTML/CSS"),
        ("Frontend:", "React.js, Vite, Tailwind CSS, Zustand, HTML5, CSS3"),
        ("Backend:", "Node.js, Express.js, REST APIs, Socket.IO, JWT Authentication"),
        ("Databases:", "PostgreSQL, MongoDB, MySQL, Prisma ORM, Redis"),
        ("AI / GenAI Tools:", "LangChain, Gemini API, Prompt Engineering, Retrieval-Augmented Generation (RAG), NLP Basics"),
        ("Developer Tools:", "Git, GitHub, Docker, Postman, Linux, VS Code"),
        ("Core CS:", "Data Structures & Algorithms, OOP, DBMS, Operating Systems, Computer Networks"),
        ("Professional Skills:", "Problem Solving, Debugging, Team Collaboration, Technical Communication")
    ]
    for label, items in skills_lines:
        story.append(Paragraph(f"<b>{label}</b> {items}", body_text))
    story.append(Spacer(1, 6))

    # Achievements
    add_section("Achievements")
    story.append(Paragraph("• Solved <b>200+ Data Structures & Algorithms problems</b> on LeetCode, HackerRank, and GeeksforGeeks, strengthening problem-solving skills across arrays, trees, graphs, dynamic programming, and binary search.", bullet_text))
    story.append(Paragraph("• Maintained a <b>CGPA of 8.74/10</b> while balancing academics, full-stack development projects, and internship responsibilities.", bullet_text))
    story.append(Paragraph("• Participated in hackathons and technical competitions at <b>LNMIIT Jaipur</b>, collaborating on innovative software solutions in team environments.", bullet_text))

    doc.build(story)
    print("PDF Generated successfully at:", pdf_path)

if __name__ == "__main__":
    generate_pdf()
