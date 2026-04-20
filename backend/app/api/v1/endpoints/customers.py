from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from sqlalchemy import or_
from app.core.database import get_db
from app.models.all_models import Customer

router = APIRouter()

@router.get("/")
def search_customers(
    q: str = Query(None),
    db: Session = Depends(get_db)
):
    query = db.query(Customer)
    if q:
        query = query.filter(
            or_(
                Customer.customerName.ilike(f"%{q}%"),
                Customer.contactFirstName.ilike(f"%{q}%"),
                Customer.contactLastName.ilike(f"%{q}%"),
                Customer.city.ilike(f"%{q}%")
            )
        )
    return query.limit(20).all()
