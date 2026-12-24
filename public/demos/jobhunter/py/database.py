"""Acceso a la base SQLite. Es el único archivo que escribe SQL."""

import sqlite3
import unicodedata
from contextlib import contextmanager
from datetime import date
from pathlib import Path

from models import STATUSES, Job

# Se calcula desde este archivo para que la base sea siempre la misma,
# sin importar desde qué carpeta se abra la app.
DATABASE = Path(__file__).resolve().parent.parent / "database" / "jobhunter.db"

# Campos que se guardan desde el formulario.
FIELDS = (
    "title", "company", "location", "modality", "url",
    "salary", "level", "source", "status", "favorite", "notes",
)


class DuplicateURLError(Exception):
    """Ya hay otra oferta guardada con el mismo link."""


def plain(text: str | None) -> str:
    """Pasa a minúsculas y saca los acentos: 'Córdoba' -> 'cordoba'."""
    decomposed = unicodedata.normalize("NFD", (text or "").lower())
    return "".join(char for char in decomposed if not unicodedata.combining(char))


@contextmanager
def unique_url():
    """Cambia el error de SQLite por uno que la pantalla puede explicar."""
    try:
        yield
    except sqlite3.IntegrityError as error:
        raise DuplicateURLError("Ya guardaste una oferta con ese link.") from error


class Database:

    def __init__(self, path: Path | str = DATABASE):
        if str(path) != ":memory:":
            Path(path).parent.mkdir(parents=True, exist_ok=True)
        self.conn = sqlite3.connect(path)
        self.conn.row_factory = sqlite3.Row
        self.conn.create_function("plain", 1, plain, deterministic=True)
        self.create_tables()

    def create_tables(self) -> None:
        with self.conn:
            self.conn.execute("""
                CREATE TABLE IF NOT EXISTS jobs(
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    title TEXT,
                    company TEXT,
                    location TEXT,
                    modality TEXT,
                    url TEXT UNIQUE,
                    salary TEXT,
                    level TEXT,
                    source TEXT,
                    applied INTEGER DEFAULT 0,
                    favorite INTEGER DEFAULT 0,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                )
            """)
            self._migrate()

    def _migrate(self) -> None:
        """Suma las columnas nuevas a una base creada con la primera versión."""
        columns = {row["name"] for row in self.conn.execute("PRAGMA table_info(jobs)")}
        if "status" not in columns:
            self.conn.execute("ALTER TABLE jobs ADD COLUMN status TEXT DEFAULT 'guardada'")
            self.conn.execute("UPDATE jobs SET status = 'postulada' WHERE applied = 1")
        if "notes" not in columns:
            self.conn.execute("ALTER TABLE jobs ADD COLUMN notes TEXT DEFAULT ''")
        if "applied_at" not in columns:
            self.conn.execute("ALTER TABLE jobs ADD COLUMN applied_at TEXT DEFAULT ''")

    def add(self, job: Job) -> int:
        job.validate()
        columns = ", ".join(FIELDS)
        marks = ", ".join("?" for _ in FIELDS)
        with unique_url(), self.conn:
            cursor = self.conn.execute(
                f"INSERT INTO jobs({columns}) VALUES ({marks})", self._values(job)
            )
            self._mark_applied(cursor.lastrowid, job.status)
        return cursor.lastrowid

    def update(self, job: Job) -> None:
        job.validate()
        assignments = ", ".join(f"{field} = ?" for field in FIELDS)
        with unique_url(), self.conn:
            self.conn.execute(
                f"UPDATE jobs SET {assignments} WHERE id = ?", (*self._values(job), job.id)
            )
            self._mark_applied(job.id, job.status)

    def set_status(self, job_id: int, status: str) -> None:
        if status not in STATUSES:
            raise ValueError("Ese estado no existe.")
        with self.conn:
            self.conn.execute("UPDATE jobs SET status = ? WHERE id = ?", (status, job_id))
            self._mark_applied(job_id, status)

    def toggle_favorite(self, job_id: int) -> None:
        with self.conn:
            self.conn.execute("UPDATE jobs SET favorite = 1 - favorite WHERE id = ?", (job_id,))

    def delete(self, job_id: int) -> None:
        with self.conn:
            self.conn.execute("DELETE FROM jobs WHERE id = ?", (job_id,))

    def get(self, job_id: int) -> Job | None:
        row = self.conn.execute("SELECT * FROM jobs WHERE id = ?", (job_id,)).fetchone()
        return self._to_job(row) if row else None

    def search(self, text: str = "", status: str = "", favorites: bool = False) -> list[Job]:
        """Devuelve las ofertas que cumplen todos los filtros, la más nueva primero."""
        conditions, values = [], []
        # Cada palabra tiene que aparecer en alguno de los campos.
        for word in text.split():
            conditions.append(
                "instr(plain(title) || ' ' || plain(company) || ' ' || plain(location) "
                "|| ' ' || plain(source) || ' ' || plain(notes), ?) > 0"
            )
            values.append(plain(word))
        if status:
            conditions.append("status = ?")
            values.append(status)
        if favorites:
            conditions.append("favorite = 1")
        where = f"WHERE {' AND '.join(conditions)}" if conditions else ""
        rows = self.conn.execute(f"SELECT * FROM jobs {where} ORDER BY id DESC", values)
        return [self._to_job(row) for row in rows]

    def stats(self) -> dict:
        """Cuenta el total, las postulaciones hechas y las ofertas de cada estado."""
        counts = dict.fromkeys(STATUSES, 0)
        for row in self.conn.execute("SELECT status, COUNT(*) AS n FROM jobs GROUP BY status"):
            counts[row["status"]] = row["n"]
        applied = self.conn.execute(
            "SELECT COUNT(*) FROM jobs WHERE applied = 1"
        ).fetchone()[0]
        return {"total": sum(counts.values()), "applied": applied, "by_status": counts}

    def close(self) -> None:
        self.conn.close()

    def _mark_applied(self, job_id: int, status: str) -> None:
        """La primera vez que deja de estar solo guardada, anota la fecha."""
        if status == "guardada":
            self.conn.execute(
                "UPDATE jobs SET applied = 0, applied_at = '' WHERE id = ?", (job_id,)
            )
        else:
            self.conn.execute(
                "UPDATE jobs SET applied = 1, applied_at = ? WHERE id = ? AND applied = 0",
                (date.today().isoformat(), job_id),
            )

    @staticmethod
    def _values(job: Job) -> tuple:
        values = []
        for field in FIELDS:
            value = getattr(job, field)
            values.append(value.strip() if isinstance(value, str) else int(value))
        # Un link vacío se guarda como NULL: así UNIQUE no choca entre ofertas sin link.
        url = FIELDS.index("url")
        values[url] = values[url] or None
        return tuple(values)

    @staticmethod
    def _to_job(row: sqlite3.Row) -> Job:
        data = {field: row[field] or "" for field in FIELDS if field != "favorite"}
        return Job(
            **data,
            favorite=bool(row["favorite"]),
            applied_at=row["applied_at"] or "",
            created_at=row["created_at"] or "",
            id=row["id"],
        )

