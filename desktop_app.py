import os
import sys
import threading
import time

import uvicorn
import webview

from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse


def resource_path(relative_path):
    if hasattr(sys, "_MEIPASS"):
        base_path = sys._MEIPASS
    else:
        base_path = os.path.abspath(".")

    return os.path.join(
        base_path,
        relative_path
    )


# =========================
# BACKEND
# =========================

backend_path = resource_path("backend")

if backend_path not in sys.path:
    sys.path.insert(
        0,
        backend_path
    )

from app.main import app as backend_app


# =========================
# FRONTEND STATIC
# =========================

frontend_path = resource_path(
    "frontend_dist"
)

frontend_app = FastAPI()

frontend_app.mount(
    "/assets",
    StaticFiles(
        directory=os.path.join(
            frontend_path,
            "assets"
        )
    ),
    name="assets"
)


@frontend_app.get("/")
def index():
    return FileResponse(
        os.path.join(
            frontend_path,
            "index.html"
        )
    )


@frontend_app.get("/{full_path:path}")
def spa(full_path: str):

    requested_file = os.path.join(
        frontend_path,
        full_path
    )

    if os.path.isfile(requested_file):
        return FileResponse(
            requested_file
        )

    return FileResponse(
        os.path.join(
            frontend_path,
            "index.html"
        )
    )


# =========================
# SERVERS
# =========================

def run_backend():
    uvicorn.run(
        backend_app,
        host="127.0.0.1",
        port=8000,
        log_level="warning"
    )


def run_frontend():
    uvicorn.run(
        frontend_app,
        host="127.0.0.1",
        port=5173,
        log_level="warning"
    )


# =========================
# DESKTOP
# =========================

if __name__ == "__main__":

    backend_thread = threading.Thread(
        target=run_backend,
        daemon=True
    )

    frontend_thread = threading.Thread(
        target=run_frontend,
        daemon=True
    )

    backend_thread.start()

    frontend_thread.start()

    time.sleep(2)

    webview.create_window(
        "Albion Business Tracker",
        "http://127.0.0.1:5173",
        width=1400,
        height=900
    )

    webview.start()