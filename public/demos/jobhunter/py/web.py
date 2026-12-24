"""Puente entre la página y el código de JobHunter.

La página llama a run() con el nombre de una acción y recibe texto JSON.
El resto de los archivos de esta carpeta son los mismos de la app de escritorio.
"""

import json
from dataclasses import asdict

from database import Database, DuplicateURLError
from demo import load_demo
from exporter import export_csv
from models import MODALITIES, STATUSES, Job

db = Database(":memory:")
load_demo(db)


def view(text="", status="", favorites=False):
    jobs = db.search(text, status, favorites)
    return {"jobs": [asdict(job) for job in jobs], "stats": db.stats()}


def save(job):
    job = Job(**job)
    if job.id:
        db.update(job)
        return job.id
    return db.add(job)


def export(text="", status="", favorites=False):
    export_csv(db.search(text, status, favorites), "/tmp/postulaciones.csv")
    with open("/tmp/postulaciones.csv", encoding="utf-8", newline="") as file:
        return file.read()


ACTIONS = {
    "options": lambda: {"statuses": STATUSES, "modalities": MODALITIES},
    "view": view,
    "save": save,
    "set_status": db.set_status,
    "toggle_favorite": db.toggle_favorite,
    "delete": db.delete,
    "export": export,
}


def run(action, arguments):
    try:
        return json.dumps({"result": ACTIONS[action](*json.loads(arguments))})
    except (ValueError, DuplicateURLError) as error:
        return json.dumps({"error": str(error)})
