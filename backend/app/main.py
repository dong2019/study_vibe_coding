from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from .bank.csv_bank import get_bank_from_local_csv
from .bank.local_bank import get_local_bank
from .bank.sheets_bank import get_bank_from_sheets_csv
from .models import QuestionBank
from .settings import get_settings


def create_app() -> FastAPI:
    settings = get_settings()
    app = FastAPI(title=settings.app_name)

    allow_origins = [x.strip() for x in settings.cors_allow_origins.split(",") if x.strip()]
    app.add_middleware(
        CORSMiddleware,
        allow_origins=allow_origins or ["*"],
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    @app.get("/health")
    def health() -> dict[str, str]:
        return {"status": "ok"}

    @app.get("/api/bank", response_model=QuestionBank)
    def bank() -> QuestionBank:
        src = (settings.bank_source or "local").lower()
        if src == "local":
            return get_local_bank(initial_lives=settings.initial_lives)
        if src == "csv":
            if not settings.local_csv_path:
                raise HTTPException(status_code=400, detail="LOCAL_CSV_PATH is required when BANK_SOURCE=csv")
            try:
                return get_bank_from_local_csv(
                    path=settings.local_csv_path,
                    initial_lives=settings.initial_lives,
                )
            except Exception as e:
                raise HTTPException(status_code=502, detail=f"failed to load local csv bank: {e}") from e
        if src == "sheets":
            if not settings.sheets_csv_url:
                raise HTTPException(status_code=400, detail="SHEETS_CSV_URL is required when BANK_SOURCE=sheets")
            try:
                return get_bank_from_sheets_csv(
                    url=settings.sheets_csv_url,
                    initial_lives=settings.initial_lives,
                )
            except Exception as e:
                raise HTTPException(status_code=502, detail=f"failed to load sheets bank: {e}") from e
        raise HTTPException(status_code=400, detail="unknown BANK_SOURCE")

    return app


app = create_app()
