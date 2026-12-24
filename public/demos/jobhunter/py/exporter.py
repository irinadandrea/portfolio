"""Exporta las ofertas a un CSV que abre bien en Excel y Google Sheets."""

import csv
from pathlib import Path

from models import STATUSES, Job

HEADERS = [
    "Puesto", "Empresa", "Ubicación", "Modalidad", "Estado", "Favorita",
    "Fecha de postulación", "Sueldo", "Nivel", "Fuente", "Link", "Notas",
]


def safe(text: str) -> str:
    """Evita que la planilla tome como fórmula un texto pegado de internet."""
    return f"'{text}" if text.startswith(("=", "+", "-", "@")) else text


def export_csv(jobs: list[Job], path: Path | str) -> None:
    # utf-8-sig agrega la marca que Excel necesita para mostrar bien los acentos.
    with open(path, "w", newline="", encoding="utf-8-sig") as file:
        writer = csv.writer(file)
        writer.writerow(HEADERS)
        for job in jobs:
            row = [
                job.title, job.company, job.location, job.modality,
                STATUSES[job.status], "Sí" if job.favorite else "No",
                job.applied_at, job.salary, job.level, job.source, job.url, job.notes,
            ]
            writer.writerow([safe(value) for value in row])
