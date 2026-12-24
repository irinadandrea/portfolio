"""Ofertas inventadas para probar la app y sacar capturas."""

from datetime import date, timedelta

from database import Database
from models import Job

# Los días indican hace cuánto se envió la postulación.
EXAMPLES = [
    (Job("Desarrolladora Full Stack Jr", "Nube Sur", "Buenos Aires", "Híbrido",
         "https://example.com/nube-sur", "", "Junior", "LinkedIn", "entrevista", True,
         "Entrevista técnica el martes a las 15. Repasar JWT y Prisma."), 9),
    (Job("Frontend React", "Tienda Ombú", "Córdoba", "Remoto",
         "https://example.com/ombu", "USD 900", "Junior", "GetOnBoard", "postulada", True,
         "Piden TypeScript y testing."), 4),
    (Job("Backend Node.js", "Pagos Andinos", "Remoto", "Remoto",
         "https://example.com/andinos", "", "Semi Senior", "LinkedIn", "rechazada"), 21),
    (Job("QA Tester", "Clínica Digital", "La Plata", "Presencial",
         "https://example.com/clinica", "", "Trainee", "Computrabajo", "postulada"), 2),
    (Job("Desarrolladora WordPress", "Estudio Faro", "Quilmes", "Híbrido",
         "https://example.com/faro", "", "Junior", "Instagram", "oferta", True,
         "Mandaron propuesta. Responder antes del viernes."), 15),
    (Job("Soporte IT", "Red Austral", "Florencio Varela", "Presencial",
         "https://example.com/austral", "", "Junior", "Bumeran"), None),
    (Job("Full Stack Next.js", "Legal Ágil", "Remoto", "Remoto",
         "https://example.com/legal-agil", "", "Junior", "LinkedIn", "guardada", False,
         "Legaltech: mencionar la carrera de Abogacía en la carta."), None),
]


def load_demo(db: Database) -> None:
    for job, days in EXAMPLES:
        job_id = db.add(job)
        if days is not None:
            sent = (date.today() - timedelta(days=days)).isoformat()
            with db.conn:
                db.conn.execute("UPDATE jobs SET applied_at = ? WHERE id = ?", (sent, job_id))
