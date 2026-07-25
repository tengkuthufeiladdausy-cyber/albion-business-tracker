from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, DeclarativeBase
from pathlib import Path
import os
import shutil
import sys


APP_NAME = "AlbionBusinessTracker"


def get_data_dir():
    """
    Store writable/persistent user data outside the PyInstaller temp folder.
    Windows:
      C:\\Users\\<user>\\AppData\\Local\\AlbionBusinessTracker
    """
    local_appdata = os.environ.get("LOCALAPPDATA")

    if local_appdata:
        data_dir = Path(local_appdata) / APP_NAME
    else:
        data_dir = Path.home() / f".{APP_NAME}"

    data_dir.mkdir(parents=True, exist_ok=True)
    return data_dir


DATA_DIR = get_data_dir()
DB_PATH = DATA_DIR / "albion.db"


def bundled_db_path():
    """
    Locate the original bundled/project database, if one exists.
    Used only to seed the persistent DB on first launch.
    """
    if getattr(sys, "frozen", False) and hasattr(sys, "_MEIPASS"):
        return Path(sys._MEIPASS) / "backend" / "albion.db"

    return Path(__file__).resolve().parent.parent / "albion.db"


# First run: preserve the database shipped with the app/project.
# After this copy, all reads/writes use the persistent AppData copy.
if not DB_PATH.exists():
    source_db = bundled_db_path()

    if source_db.exists() and source_db.resolve() != DB_PATH.resolve():
        shutil.copy2(source_db, DB_PATH)


DATABASE_URL = f"sqlite:///{DB_PATH.as_posix()}"


engine = create_engine(
    DATABASE_URL,
    connect_args={"check_same_thread": False}
)


SessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine
)


class Base(DeclarativeBase):
    pass


def get_db():
    db = SessionLocal()

    try:
        yield db
    finally:
        db.close()
