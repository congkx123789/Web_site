from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from sqlalchemy import or_, func
from app.core.database import get_db
from app.models.all_models import Order

router = APIRouter()

@router.get("/")
def get_orders(
    q: str = Query(None),
    db: Session = Depends(get_db)
):
    query = db.query(Order)
    if q:
        query = query.filter(
            or_(
                func.cast(Order.orderNumber, func.String).ilike(f"%{q}%"),
                Order.status.ilike(f"%{q}%"),
                Order.comments.ilike(f"%{q}%")
            )
        )
    return query.limit(50).all()
