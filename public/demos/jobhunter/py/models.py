"""Los datos con los que trabaja la app."""

from dataclasses import dataclass

# Clave que se guarda en la base -> texto que se ve en pantalla.
# El orden es el recorrido normal de una postulación.
STATUSES = {
    "guardada": "Guardada",
    "postulada": "Postulada",
    "entrevista": "Entrevista",
    "oferta": "Oferta",
    "rechazada": "Rechazada",
}

MODALITIES = ["Remoto", "Híbrido", "Presencial"]


@dataclass
class Job:
    """Una oferta laboral."""

    title: str
    company: str
    location: str = ""
    modality: str = ""
    url: str = ""
    salary: str = ""
    level: str = ""
    source: str = ""
    status: str = "guardada"
    favorite: bool = False
    notes: str = ""
    applied_at: str = ""  # AAAA-MM-DD; la completa la base al postularse
    created_at: str = ""
    id: int | None = None

    def validate(self) -> None:
        """Lanza ValueError con un mensaje para mostrar si falta algo."""
        if not self.title.strip():
            raise ValueError("Escribí el puesto.")
        if not self.company.strip():
            raise ValueError("Escribí la empresa.")
        if self.status not in STATUSES:
            raise ValueError("Ese estado no existe.")
        if self.url.strip() and not self.url.strip().startswith(("http://", "https://")):
            raise ValueError("El link tiene que empezar con http:// o https://")
