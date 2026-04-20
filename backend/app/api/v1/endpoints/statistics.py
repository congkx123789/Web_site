from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.services import stats_service

router = APIRouter()

@router.get("/sales")
def get_sales_overview(db: Session = Depends(get_db)):
    return stats_service.get_sales_stats(db)

@router.get("/top-customers")
def get_top_customers(db: Session = Depends(get_db)):
    return stats_service.get_top_customers(db)

@router.get("/pivot")
def get_pivot_raw_data(db: Session = Depends(get_db)):
    return stats_service.get_pivot_data(db)
