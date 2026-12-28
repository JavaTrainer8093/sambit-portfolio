"""Build the downloadable résumé PDF from the source résumé content."""

from pathlib import Path

from reportlab.lib import colors
from reportlab.lib.enums import TA_RIGHT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase.pdfmetrics import stringWidth
from reportlab.platypus import (
    BaseDocTemplate,
    Frame,
    HRFlowable,
    KeepTogether,
    PageBreak,
    PageTemplate,
    Paragraph,
    Spacer,
    Table,
    TableStyle,
)

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public" / "Sambit-Kumar-Baral-Resume.pdf"

INK = colors.HexColor("#0d130f")
BODY = colors.HexColor("#252d27")
MUTED = colors.HexColor("#5f6b62")
ACCENT = colors.HexColor("#54730f")
RULE = colors.HexColor("#cfd6c8")
SOFT = colors.HexColor("#f3f5ef")

PAGE_W, PAGE_H = A4
MARGIN = 46
CONTENT_W = PAGE_W - 2 * MARGIN

styles = {
    "name": ParagraphStyle(
        "name",
        fontName="Times-Bold",
        fontSize=24,
        leading=26,
        textColor=INK,
        spaceAfter=2,
    ),
    "role": ParagraphStyle(
        "role",
        fontName="Helvetica-Bold",
        fontSize=8.8,
        leading=12,
        textColor=ACCENT,
        spaceAfter=5,
    ),
    "contact": ParagraphStyle(
        "contact",
        fontName="Helvetica",
        fontSize=8.2,
        leading=12.5,
        textColor=BODY,
    ),
    "section": ParagraphStyle(
        "section",
        fontName="Helvetica-Bold",
        fontSize=9,
        leading=11,
        textColor=INK,
        spaceBefore=0,
        spaceAfter=0,
    ),
    "body": ParagraphStyle(
        "body",
        fontName="Helvetica",
        fontSize=9,
        leading=12.9,
        textColor=BODY,
        spaceAfter=5,
    ),
    "bullet": ParagraphStyle(
        "bullet",
        fontName="Helvetica",
        fontSize=9,
        leading=12.9,
        textColor=BODY,
        leftIndent=12,
        bulletIndent=1,
        spaceAfter=3.2,
    ),
    "role": ParagraphStyle(
        "role",
        fontName="Helvetica-Bold",
        fontSize=10.2,
        leading=12.6,
        textColor=INK,
    ),
    "company": ParagraphStyle(
        "company",
        fontName="Helvetica-Bold",
        fontSize=8.8,
        leading=12.6,
        textColor=ACCENT,
    ),
    "period": ParagraphStyle(
        "period",
        fontName="Helvetica",
        fontSize=8.2,
        leading=11.2,
        textColor=MUTED,
        alignment=TA_RIGHT,
    ),
    "small": ParagraphStyle(
        "small",
        fontName="Helvetica",
        fontSize=8.3,
        leading=11.8,
        textColor=MUTED,
    ),
    "project": ParagraphStyle(
        "project",
        fontName="Helvetica-Bold",
        fontSize=10.4,
        leading=13,
        textColor=INK,
        spaceAfter=2,
    ),
    "stack": ParagraphStyle(
        "stack",
        fontName="Helvetica",
        fontSize=8,
        leading=11.4,
        textColor=ACCENT,
        spaceAfter=5,
    ),
}


def section(title):
    return [
        Spacer(1, 9),
        Paragraph(title.upper(), styles["section"]),
        Spacer(1, 3),
        HRFlowable(width="100%", thickness=0.8, color=ACCENT, spaceBefore=0, spaceAfter=6),
    ]


def bullet(text):
    return Paragraph(text, styles["bullet"], bulletText="•")


def skill(label, text):
    return Paragraph(f"<b>{label}:</b> {text}", styles["body"])


def job(role, company, period, location, bullets):
    left = Paragraph(
        f"{role}<br/><font color='#54730f'>{company}</font>", styles["role"]
    )
    right = Paragraph(f"{period}<br/>{location}", styles["period"])
    table = Table([[left, right]], colWidths=[CONTENT_W - 132, 132])
    table.setStyle(
        TableStyle(
            [
                ("VALIGN", (0, 0), (-1, -1), "TOP"),
                ("LEFTPADDING", (0, 0), (-1, -1), 0),
                ("RIGHTPADDING", (0, 0), (-1, -1), 0),
                ("TOPPADDING", (0, 0), (-1, -1), 0),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 4),
            ]
        )
    )
    return [table] + [bullet(item) for item in bullets]


def on_page(canvas, doc):
    canvas.saveState()
    footer_y = 26
    canvas.setStrokeColor(RULE)
    canvas.setLineWidth(0.6)
    canvas.line(MARGIN, footer_y + 11, PAGE_W - MARGIN, footer_y + 11)
    canvas.setFont("Helvetica", 7.4)
    canvas.setFillColor(MUTED)
    canvas.drawString(MARGIN, footer_y, "Sambit Kumar Baral · Java Full Stack Developer")
    page_label = f"Page {doc.page} of 2"
    canvas.drawRightString(PAGE_W - MARGIN, footer_y, page_label)
    canvas.restoreState()


doc = BaseDocTemplate(
    str(OUT),
    pagesize=A4,
    leftMargin=MARGIN,
    rightMargin=MARGIN,
    topMargin=38,
    bottomMargin=48,
    title="Sambit Kumar Baral — Java Full Stack Developer",
    author="Sambit Kumar Baral",
    subject="Résumé",
)
frame = Frame(
    MARGIN,
    48,
    CONTENT_W,
    PAGE_H - 48 - 38,
    id="main",
    leftPadding=0,
    rightPadding=0,
    topPadding=0,
    bottomPadding=0,
)
doc.addPageTemplates([PageTemplate(id="main", frames=[frame], onPage=on_page)])

story = []

# Header
story.append(
    HRFlowable(width="100%", thickness=2.2, color=ACCENT, spaceBefore=0, spaceAfter=12)
)
story.append(Paragraph("SAMBIT KUMAR BARAL", styles["name"]))
story.append(Paragraph("JAVA FULL STACK DEVELOPER  |  GEN AI ENTHUSIAST", styles["role"]))
contact = (
    "Bengaluru, Karnataka, India &nbsp;·&nbsp; +91-8763121096 &nbsp;·&nbsp; "
    "<link href='mailto:sambitbaral1@gmail.com' color='#252d27'>sambitbaral1@gmail.com</link> &nbsp;·&nbsp; "
    "<link href='https://github.com/javatrainer8093' color='#252d27'>github.com/javatrainer8093</link>"
)
story.append(Paragraph(contact, styles["contact"]))
story.append(Spacer(1, 4))

# Summary
story += section("Professional summary")
story.append(
    Paragraph(
        "Results-driven Java Full Stack Engineer with <b>5.1+ years</b> of experience developing scalable "
        "enterprise applications using <b>Java, Spring Boot, Microservices, and React.js</b>. Skilled in "
        "REST APIs, Spring Security, JPA/Hibernate, Apache Kafka, Redis, Circuit Breaker (Resilience4j), "
        "Design Patterns, System Design, AWS, Docker, and Kubernetes. Hands-on experience with Generative AI, "
        "LLMs, Retrieval-Augmented Generation (RAG), and Prompt Engineering to build AI-powered applications. "
        "Proven success delivering high-quality solutions in Agile environments across Banking, IT Services, "
        "and FinTech, and recognised with the <b>Best Employee Award (2022)</b> for outstanding technical "
        "contributions.",
        styles["body"],
    )
)

# Skills
story += section("Technical skills")
story.append(
    skill("Languages", "Java 8/17, C, C++")
)
story.append(
    skill(
        "Frameworks",
        "Spring Boot 2.x/3.x, Spring MVC, Spring Security, Hibernate, Microservices",
    )
)
story.append(
    skill(
        "Gen AI &amp; ML",
        "LangChain4j, OpenAI API, Anthropic Claude API, Prompt Engineering, RAG, Hugging Face "
        "Transformers, LLM Integration, Vector Databases (Pinecone / ChromaDB)",
    )
)
story.append(
    skill("Frontend / UI", "React.js, JavaScript (ES6+), HTML5, CSS3, jQuery, Ajax")
)
story.append(skill("Databases", "Oracle 9i/10g, MySQL 5.x, PostgreSQL"))
story.append(
    skill(
        "Cloud &amp; DevOps",
        "AWS (EC2, S3, Lambda), Azure, Docker, Kubernetes, Jenkins, Maven, Git, Kafka",
    )
)
story.append(skill("API &amp; Web Services", "RESTful APIs, SOAP, Swagger / OpenAPI"))
story.append(skill("Testing &amp; QA", "JUnit 5, Mockito, Postman, SonarQube"))
story.append(
    skill("Servers &amp; Tools", "Tomcat 9, GlassFish 5, WildFly 16, JIRA, IntelliJ IDEA")
)

# Experience
story += section("Professional experience")
story += job(
    "Associate Consultant",
    "Infosys",
    "15 May 2023 – Present",
    "Bengaluru, India",
    [
        "Work as a Senior Java Full Stack Developer delivering scalable enterprise applications using "
        "Spring Boot, Microservices, and React for enterprise clients.",
        "Contribute to backend architecture, REST API design, and cloud-native deployment using Docker "
        "and Kubernetes.",
        "Collaborate with cross-functional Agile teams to deliver production-grade features and improvements.",
    ],
)
story.append(Spacer(1, 5))
story += job(
    "Software Engineer",
    "TechM",
    "20 Nov 2021 – 27 Mar 2023",
    "India",
    [
        "Built and maintained RESTful microservices using Spring Boot, Hibernate, and Oracle/MySQL for "
        "enterprise applications.",
        "Developed frontend modules using React.js and integrated with backend APIs.",
        "Wrote unit and integration tests using JUnit/Mockito, maintaining strong code quality standards.",
    ],
)
story.append(Spacer(1, 5))
story += job(
    "Trainee Programmer",
    "Bharatcores Pvt",
    "10 May 2021 – 18 Nov 2021",
    "India",
    [
        "Started career building Java backend modules and REST APIs as part of an enterprise application team.",
        "Gained foundational experience in Spring Boot, SQL databases, and Agile development practices.",
    ],
)

story.append(PageBreak())

# Key project
story += section("Key projects")
story.append(
    Paragraph(
        "McKesson Medical-Surgical — B2B eCommerce Portal (Simone)", styles["project"]
    )
)
story.append(
    Paragraph(
        "<b>Stack:</b> Java 17 · Spring Boot · Spring Security · FreeMarker · Azure AKS · Azure Service Bus · "
        "Redis · JWT · Docker · Concourse CI · GitHub Actions · ELK · Grafana",
        styles["stack"],
    )
)
for item in [
    "Developed a large-scale B2B eCommerce portal enabling healthcare providers to browse medical catalogs, "
    "manage carts, place and track orders, process invoices/returns, and support contract pricing.",
    "Built a Backend-for-Frontend (BFF) application using Java 17, Spring Boot, Spring Security, and "
    "FreeMarker, orchestrating 20+ downstream microservices deployed on Azure Kubernetes Service (AKS).",
    "Implemented JWT, Azure Service Bus–based asynchronous messaging, Redis caching/session management, "
    "and Spring Cloud Config for centralised configuration across 40+ services.",
    "Developed a custom circuit breaker and Redis-based distributed locking (@LockedOperation) mechanisms "
    "for fault tolerance and concurrency control in distributed environments.",
    "Integrated multiple payment strategies (CyberSource &amp; ACH) using the Strategy Design Pattern and "
    "implemented domain workflows for CSOS (controlled substance ordering) and PHD (Patient Health Data).",
    "Managed CI/CD pipelines with Concourse CI, GitHub Actions, and Docker, and monitored production systems "
    "using Datadog APM, ELK Stack, and Prometheus/Grafana.",
]:
    story.append(bullet(item))

# Education
story += section("Education")
edu_left = Paragraph(
    "<b>B.Tech in Computer Science</b><br/>"
    "<font color='#54730f'>Centurion University of Technology &amp; Management</font>",
    ParagraphStyle(
        "edu-left",
        fontName="Helvetica",
        fontSize=9.4,
        leading=13.2,
        textColor=INK,
    ),
)
edu_right = Paragraph("2016 – 2020<br/>CGPA: 7.9 / 10", styles["period"])
edu_table = Table([[edu_left, edu_right]], colWidths=[CONTENT_W - 132, 132])
edu_table.setStyle(
    TableStyle(
        [
            ("VALIGN", (0, 0), (-1, -1), "TOP"),
            ("LEFTPADDING", (0, 0), (-1, -1), 0),
            ("RIGHTPADDING", (0, 0), (-1, -1), 0),
            ("TOPPADDING", (0, 0), (-1, -1), 0),
            ("BOTTOMPADDING", (0, 0), (-1, -1), 0),
        ]
    )
)
story.append(edu_table)

# Certifications & achievements
story += section("Certifications &amp; achievements")
for item in [
    "AWS Certified Cloud Practitioner (in progress)",
    "Best Employee Award 2022 — for exceptional code quality and delivery",
    "Appreciation letter from Team Lead for on-time delivery of critical banking modules",
    "School First in SSC (Senior Secondary Certificate Examination)",
]:
    story.append(bullet(item))

# Personal details
story += section("Additional information")
story.append(
    Paragraph(
        "<b>Languages:</b> English, Hindi, Odia &nbsp;&nbsp;|&nbsp;&nbsp; "
        "<b>Nationality:</b> Indian &nbsp;&nbsp;|&nbsp;&nbsp; "
        "<b>Location:</b> Bengaluru, Karnataka, India",
        styles["body"],
    )
)
story.append(
    Paragraph(
        "References available upon request.", styles["small"]
    )
)

OUT.parent.mkdir(parents=True, exist_ok=True)
doc.build(story)
print(f"Wrote {OUT} ({OUT.stat().st_size} bytes)")
