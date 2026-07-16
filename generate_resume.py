import os
import sys

# Ensure reportlab is imported
try:
    from reportlab.lib.pagesizes import letter
    from reportlab.lib import colors
    from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, HRFlowable
    from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
    from reportlab.lib.units import inch
except ImportError:
    print("reportlab not found. Installing reportlab first...")
    os.system("pip install reportlab")
    from reportlab.lib.pagesizes import letter
    from reportlab.lib import colors
    from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, HRFlowable
    from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
    from reportlab.lib.units import inch

def generate_pdf(filename="Tharikaa_L_S_Resume.pdf"):
    # 0.5 inch margins = 36 points
    margin = 36
    doc = SimpleDocTemplate(
        filename,
        pagesize=letter,
        leftMargin=margin,
        rightMargin=margin,
        topMargin=margin,
        bottomMargin=margin
    )
    
    styles = getSampleStyleSheet()
    
    # Custom colors
    PRIMARY_COLOR = colors.HexColor("#0f172a")    # Slate 900 (Navy/Slate)
    SECONDARY_COLOR = colors.HexColor("#475569")  # Slate 600
    ACCENT_COLOR = colors.HexColor("#1d4ed8")     # Blue 700 (Accent Blue)
    TEXT_COLOR = colors.HexColor("#1e293b")       # Slate 800 (Dark text)
    LINE_COLOR = colors.HexColor("#e2e8f0")       # Slate 200
    
    # Custom Paragraph Styles
    name_style = ParagraphStyle(
        'Name',
        fontName='Helvetica-Bold',
        fontSize=22,
        leading=26,
        textColor=PRIMARY_COLOR,
        alignment=0, # Left-aligned
        spaceAfter=2
    )
    
    title_style = ParagraphStyle(
        'Title',
        fontName='Helvetica-Bold',
        fontSize=11,
        leading=14,
        textColor=ACCENT_COLOR,
        spaceAfter=6
    )
    
    contact_style = ParagraphStyle(
        'Contact',
        fontName='Helvetica',
        fontSize=9,
        leading=12,
        textColor=SECONDARY_COLOR,
        alignment=2 # Right-aligned
    )
    
    section_heading_style = ParagraphStyle(
        'SectionHeading',
        fontName='Helvetica-Bold',
        fontSize=11,
        leading=14,
        textColor=PRIMARY_COLOR,
        spaceBefore=8,
        spaceAfter=4,
        keepWithNext=True
    )
    
    body_style = ParagraphStyle(
        'Body',
        fontName='Helvetica',
        fontSize=9,
        leading=13,
        textColor=TEXT_COLOR,
        spaceAfter=4
    )
    
    bold_body_style = ParagraphStyle(
        'BoldBody',
        fontName='Helvetica-Bold',
        fontSize=9.5,
        leading=13,
        textColor=PRIMARY_COLOR,
        spaceAfter=2
    )
    
    role_style = ParagraphStyle(
        'Role',
        fontName='Helvetica-Oblique',
        fontSize=9,
        leading=12,
        textColor=SECONDARY_COLOR,
        spaceAfter=4
    )
    
    date_style = ParagraphStyle(
        'Date',
        fontName='Helvetica-Bold',
        fontSize=9,
        leading=12,
        textColor=SECONDARY_COLOR,
        alignment=2
    )
    
    bullet_style = ParagraphStyle(
        'Bullet',
        fontName='Helvetica',
        fontSize=8.5,
        leading=11.5,
        textColor=TEXT_COLOR,
        leftIndent=12,
        firstLineIndent=-8,
        spaceAfter=3
    )

    story = []
    
    # ------------------ HEADER ------------------
    header_left = [
        Paragraph("THARIKAA L S", name_style),
        Paragraph("AI & Data Science Student | Backend Developer & UI/UX Designer", title_style)
    ]
    
    header_right = [
        Paragraph("<b>Phone:</b> +91 8778074218", contact_style),
        Paragraph("<b>Email:</b> <a href='mailto:tharikaals2005@gmail.com'><font color='#1d4ed8'>tharikaals2005@gmail.com</font></a>", contact_style),
        Paragraph("<b>LinkedIn:</b> <a href='https://www.linkedin.com/in/tharikaa-loganathan'><font color='#1d4ed8'>linkedin.com/in/tharikaa-loganathan</font></a>", contact_style),
        Paragraph("<b>GitHub:</b> <a href='https://github.com/tharikaa-loganathan'><font color='#1d4ed8'>github.com/tharikaa-loganathan</font></a>", contact_style)
    ]
    
    # Put header in a 2-column table to align left info and right info
    header_table_data = [[header_left, header_right]]
    # Total width is 540 points (8.5 inches * 72 - 72)
    header_table = Table(header_table_data, colWidths=[310, 230])
    header_table.setStyle(TableStyle([
        ('VALIGN', (0,0), (-1,-1), 'TOP'),
        ('LEFTPADDING', (0,0), (-1,-1), 0),
        ('RIGHTPADDING', (0,0), (-1,-1), 0),
        ('TOPPADDING', (0,0), (-1,-1), 0),
        ('BOTTOMPADDING', (0,0), (-1,-1), 0),
    ]))
    
    story.append(header_table)
    story.append(Spacer(1, 6))
    
    # ------------------ SECTION SEPARATOR FUNCTION ------------------
    def add_section_header(title):
        story.append(Paragraph(title.upper(), section_heading_style))
        # Draw a line under header
        story.append(HRFlowable(width="100%", thickness=1, color=PRIMARY_COLOR, spaceBefore=1, spaceAfter=6))

    # ------------------ PROFESSIONAL SUMMARY ------------------
    add_section_header("Professional Summary")
    summary_text = (
        "Detail-oriented and motivated Artificial Intelligence and Data Science undergraduate with hands-on experience "
        "in web development, UI/UX design, backend development, and API integration. Strong foundation in building "
        "responsive web applications, optimizing user experience, and developing scalable backend systems. Passionate "
        "about problem-solving, clean design, and creating user-centric digital solutions."
    )
    story.append(Paragraph(summary_text, body_style))
    story.append(Spacer(1, 4))
    
    # ------------------ EDUCATION ------------------
    add_section_header("Education")
    
    edu_data = [
        [
            Paragraph("<b>B.Tech. in Artificial Intelligence & Data Science</b><br/>Nandha Engineering College, Erode", body_style),
            Paragraph("<b>2023 &ndash; 2027</b><br/>Current CGPA: 8.67 / 10", date_style)
        ],
        [
            Paragraph("<b>Class (XII) - Higher Secondary School</b><br/>Reliance Matric Hr. Sec. School", body_style),
            Paragraph("<b>May 2023</b><br/>Score: 84%", date_style)
        ]
    ]
    edu_table = Table(edu_data, colWidths=[380, 160])
    edu_table.setStyle(TableStyle([
        ('VALIGN', (0,0), (-1,-1), 'TOP'),
        ('LEFTPADDING', (0,0), (-1,-1), 0),
        ('RIGHTPADDING', (0,0), (-1,-1), 0),
        ('TOPPADDING', (0,0), (-1,-1), 2),
        ('BOTTOMPADDING', (0,0), (-1,-1), 4),
    ]))
    story.append(edu_table)
    story.append(Spacer(1, 4))
    
    # ------------------ INTERNSHIPS ------------------
    add_section_header("Internships")
    
    # Internship 1: Mist
    title_table1 = Table([
        [Paragraph("<b>Backend Developer Intern</b> | Mist Software Solutions Pvt. Ltd.", bold_body_style), Paragraph("<b>July 2025</b>", date_style)]
    ], colWidths=[400, 140])
    title_table1.setStyle(TableStyle([
        ('VALIGN', (0,0), (-1,-1), 'TOP'), ('LEFTPADDING', (0,0), (-1,-1), 0), ('RIGHTPADDING', (0,0), (-1,-1), 0),
        ('TOPPADDING', (0,0), (-1,-1), 0), ('BOTTOMPADDING', (0,0), (-1,-1), 0)
    ]))
    story.append(title_table1)
    story.append(Paragraph("&bull; Gained hands-on experience in backend development using PHP and MySQL by designing secure server side functionalities and managing databases efficiently. Developed RESTful APIs to integrate frontend and backend systems, improving application performance, data flow, and overall system efficiency.", bullet_style))
    
    story.append(Spacer(1, 4))
    
    # Internship 2: ShenAi
    title_table2 = Table([
        [Paragraph("<b>UI/UX Design Intern</b> | ShenAi Private Software Solutions", bold_body_style), Paragraph("<b>Aug 2024</b>", date_style)]
    ], colWidths=[400, 140])
    title_table2.setStyle(TableStyle([
        ('VALIGN', (0,0), (-1,-1), 'TOP'), ('LEFTPADDING', (0,0), (-1,-1), 0), ('RIGHTPADDING', (0,0), (-1,-1), 0),
        ('TOPPADDING', (0,0), (-1,-1), 0), ('BOTTOMPADDING', (0,0), (-1,-1), 0)
    ]))
    story.append(title_table2)
    story.append(Paragraph("&bull; Gained practical experience in user research, wireframing, prototyping, usability testing, and visual design principles while contributing to real-world design tasks.", bullet_style))
    
    story.append(Spacer(1, 4))
    
    # ------------------ PROJECTS ------------------
    add_section_header("Projects")
    
    proj_desc1 = "<b>Health-Mate | React.js, API Integration:</b> Health web app built using React and API integration for real-time health data monitoring and diagnostic suggestions."
    proj_desc2 = "<b>Emotion-Based Motivational Chatbot | AI, Python, NLP:</b> AI chatbot that detects user emotions and responds with personalized motivational messages."
    proj_desc3 = "<b>Placement Assistant | AI, React, Node.js:</b> AI-based placement assistant for career guidance, resume compatibility analysis (ATS scoring), and skill gap assessment."
    proj_desc4 = "<b>Symptom-Based Disease Diagnosis Web App | Python, ML, Flask, Scikit-learn:</b> Web prediction application that classifies potential illnesses from entered symptoms."
    
    story.append(Paragraph("&bull; " + proj_desc3, bullet_style))
    story.append(Paragraph("&bull; " + proj_desc4, bullet_style))
    story.append(Paragraph("&bull; " + proj_desc1, bullet_style))
    story.append(Paragraph("&bull; " + proj_desc2, bullet_style))
    
    story.append(Spacer(1, 4))
    
    # ------------------ TECHNICAL SKILLS ------------------
    add_section_header("Technical Skills")
    
    skills_data = [
        [Paragraph("<b>Languages:</b>", bold_body_style), Paragraph("Java, JavaScript, Python", body_style)],
        [Paragraph("<b>Web Technologies:</b>", bold_body_style), Paragraph("HTML5, CSS3, React.js", body_style)],
        [Paragraph("<b>Backend & Databases:</b>", bold_body_style), Paragraph("Node.js, PHP, MySQL", body_style)],
        [Paragraph("<b>Tools & Platforms:</b>", bold_body_style), Paragraph("Git, GitHub, Visual Studio Code", body_style)]
    ]
    skills_table = Table(skills_data, colWidths=[130, 410])
    skills_table.setStyle(TableStyle([
        ('VALIGN', (0,0), (-1,-1), 'TOP'),
        ('LEFTPADDING', (0,0), (-1,-1), 0),
        ('RIGHTPADDING', (0,0), (-1,-1), 0),
        ('TOPPADDING', (0,0), (-1,-1), 1),
        ('BOTTOMPADDING', (0,0), (-1,-1), 2),
    ]))
    story.append(skills_table)
    story.append(Spacer(1, 4))
    
    # ------------------ CERTIFICATIONS ------------------
    add_section_header("Certifications & Awards")
    
    certs_left = [
        Paragraph("&bull; <b>Python Programming:</b> IIT Madras (2024)", bullet_style),
        Paragraph("&bull; <b>Java Certificate Course:</b> IFC (2024)", bullet_style)
    ]
    certs_right = [
        Paragraph("&bull; <b>Cloud Computing:</b> NPTEL (2024)", bullet_style),
        Paragraph("&bull; <b>Best Student Award:</b> Co-Curricular Activities (2025)", bullet_style)
    ]
    
    certs_table_data = [[certs_left, certs_right]]
    certs_table = Table(certs_table_data, colWidths=[270, 270])
    certs_table.setStyle(TableStyle([
        ('VALIGN', (0,0), (-1,-1), 'TOP'),
        ('LEFTPADDING', (0,0), (-1,-1), 0),
        ('RIGHTPADDING', (0,0), (-1,-1), 0),
        ('TOPPADDING', (0,0), (-1,-1), 0),
        ('BOTTOMPADDING', (0,0), (-1,-1), 0),
    ]))
    story.append(certs_table)
    
    # Build Document
    doc.build(story)
    print(f"Successfully generated {filename}")

if __name__ == '__main__':
    filename = "Tharikaa_L_S_Resume.pdf"
    if len(sys.argv) > 1:
        filename = sys.argv[1]
    generate_pdf(filename)
