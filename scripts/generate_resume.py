"""Generate the portfolio's downloadable resume."""

from html import escape
from pathlib import Path

from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import HRFlowable, Paragraph, SimpleDocTemplate, Spacer, Table, TableStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont


ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "public" / "assets" / "resume.pdf"
FONT_DIR = Path("/usr/share/fonts/truetype/lato")
REGULAR_FONT = FONT_DIR / "Lato-Regular.ttf"
BOLD_FONT = FONT_DIR / "Lato-Bold.ttf"
if not REGULAR_FONT.exists() or not BOLD_FONT.exists():
    REGULAR_FONT = Path("/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf")
    BOLD_FONT = Path("/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf")

pdfmetrics.registerFont(TTFont("Lato", str(REGULAR_FONT)))
pdfmetrics.registerFont(TTFont("Lato-Bold", str(BOLD_FONT)))
pdfmetrics.registerFontFamily("Lato", normal="Lato", bold="Lato-Bold")

INK = colors.HexColor("#18212A")
MUTED = colors.HexColor("#4B5A67")
RULE = colors.HexColor("#C9D1D7")
PAGE_WIDTH, _ = A4
CONTENT_WIDTH = PAGE_WIDTH - 84

name_style = ParagraphStyle(
    "Name", fontName="Lato-Bold", fontSize=20, leading=24, textColor=INK,
    alignment=TA_CENTER, spaceAfter=2,
)
tagline_style = ParagraphStyle(
    "Tagline", fontName="Lato", fontSize=10, leading=14, textColor=MUTED,
    alignment=TA_CENTER, spaceAfter=5,
)
contact_style = ParagraphStyle(
    "Contact", fontName="Lato", fontSize=8.7, leading=12, textColor=INK,
    alignment=TA_CENTER,
)
section_style = ParagraphStyle(
    "Section", fontName="Lato-Bold", fontSize=11.2, leading=14,
    textColor=INK, spaceBefore=10, spaceAfter=4,
)
body_style = ParagraphStyle(
    "Body", fontName="Lato", fontSize=9.4, leading=13.2, textColor=INK,
)
bullet_style = ParagraphStyle(
    "Bullet", parent=body_style, fontSize=9.2, leading=13,
    leftIndent=11, firstLineIndent=-9,
    spaceAfter=2,
)
item_style = ParagraphStyle(
    "Item", fontName="Lato-Bold", fontSize=9.8, leading=13, textColor=INK,
)
date_style = ParagraphStyle(
    "Date", fontName="Lato", fontSize=9, leading=13,
    textColor=MUTED, alignment=2,
)


def section(story, title):
    story.append(Paragraph(title, section_style))
    story.append(HRFlowable(width="100%", thickness=0.6, color=RULE, spaceAfter=5))


def item(story, label, date, bullets):
    heading = Table(
        [[Paragraph(label, item_style), Paragraph(date, date_style)]],
        colWidths=[CONTENT_WIDTH * 0.72, CONTENT_WIDTH * 0.28],
        hAlign="LEFT",
    )
    heading.setStyle(TableStyle([
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
        ("LEFTPADDING", (0, 0), (-1, -1), 0),
        ("RIGHTPADDING", (0, 0), (-1, -1), 0),
        ("TOPPADDING", (0, 0), (-1, -1), 0),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 2),
    ]))
    story.append(heading)
    for bullet in bullets:
        story.append(Paragraph(f"• {escape(bullet)}", bullet_style))
    story.append(Spacer(1, 4))


def build_resume():
    story = [
        Paragraph("Rudra Sen Mallik", name_style),
        Paragraph("Software Engineer", tagline_style),
        Paragraph(
            'Pune, India  |  +91 8877298660  |  '
            '<link href="mailto:theruderaw678@gmail.com" color="#204F79">theruderaw678@gmail.com</link>',
            contact_style,
        ),
        Paragraph(
            '<link href="https://www.linkedin.com/in/rudra-sen-mallik-a03187301/" color="#204F79">LinkedIn</link>'
            '  |  <link href="https://github.com/theruderaw/" color="#204F79">GitHub</link>'
            '  |  <link href="https://leetcode.com/u/theruderaw678/" color="#204F79">LeetCode</link>',
            contact_style,
        ),
        Spacer(1, 5),
    ]

    section(story, "Professional Summary")
    story.append(Paragraph(
        "Software engineer focused on reliable systems, database management, and DevOps. "
        "Experienced in backend development and interested in database internals, network protocols, "
        "and maintainable software architecture.",
        body_style,
    ))

    section(story, "Skills")
    story.append(Paragraph("<b>Languages:</b> Go, Rust, Python, JavaScript, SQL, Bash", body_style))
    story.append(Paragraph("<b>Backend and data:</b> PostgreSQL, FastAPI, TCP, protocol design, database systems", body_style))
    story.append(Paragraph("<b>Infrastructure:</b> Linux, Docker, Git, CI/CD, deployment engineering", body_style))

    section(story, "Professional Experience")
    item(story, "Software Engineer  |  366Pi", "Sep 2026 – Present", [
        "Serve as Lead Engineer on a software engineering project, overseeing technical direction, system architecture and engineering delivery.",
        "Lead project organisation, sprint planning, task prioritisation, work allocation and delivery tracking.",
        "Drive architectural decisions, code reviews, engineering standards and release readiness.",
        "Contribute across multiple concurrent software projects, balancing engineering responsibilities, technical assessments and delivery priorities.",
    ])
    item(story, "Backend Developer Intern  |  CodeMischief Coding Solutions", "Feb 2024 – Jun 2024", [
        "Built FastAPI and PostgreSQL backends for CRM and ERP workflows.",
        "Implemented SMTP workflows and dynamic PDF generation.",
        "Optimized reporting queries for client analysis.",
    ])

    section(story, "Projects")
    item(story, '<link href="https://github.com/theruderaw/Safety-and-Health-Monitoring-Helmet-for-Industrial-Workers" color="#204F79">Safety Monitoring Helmet</link>  |  Capstone project', "Completed Jun 2026", [
        "Built an IoT safety helmet with heart-rate monitoring, fall detection, and RFID authentication.",
        "Developed a FastAPI and PostgreSQL backend with WebSockets and a React dashboard.",
    ])
    item(story, '<link href="https://github.com/theruderaw/EmberDB" color="#204F79">EmberDB</link>  |  Active project', "Ongoing", [
        "Building a Redis-like key-value database in Rust with binary storage, key expiration, and atomic counters.",
        "Implemented a versioned TCP protocol, snapshot persistence, and isolated integration tests.",
    ])
    item(story, '<link href="https://github.com/theruderaw/kartr" color="#204F79">Kartr</link>  |  Planned project', "Architecture exploration", [
        "Planned self-hosted, model-independent Python execution platform built around EmberDB, with orchestration as one use case.",
        "Exploring explicit operations, application-enforced permissions, persistent state and auditable execution.",
    ])

    section(story, "Education")
    item(story, "B.Tech., Electronics and Communications Engineering", "Nov 2021 – May 2026", [
        "MIT World Peace University, Pune  |  CGPA: 7.56/10",
    ])

    section(story, "Leadership")
    story.append(Paragraph(
        "Student Placement Representative (SOEEE), May 2023 – Jun 2024  |  "
        "Class Representative, Nov 2022 – Jun 2023",
        body_style,
    ))

    document = SimpleDocTemplate(
        str(OUTPUT), pagesize=A4, leftMargin=42, rightMargin=42,
        topMargin=34, bottomMargin=34,
        title="Rudra Sen Mallik - Resume", author="Rudra Sen Mallik",
    )
    document.build(story)


if __name__ == "__main__":
    build_resume()
