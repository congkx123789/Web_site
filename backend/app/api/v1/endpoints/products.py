from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from sqlalchemy import or_
from app.core.database import get_db
from app.models.all_models import Product

router = APIRouter()

@router.get("/")
def get_products(
    q: str = Query(None),
    db: Session = Depends(get_db)
):
    query = db.query(Product)
    if q:
        query = query.filter(
            or_(
                Product.productName.ilike(f"%{q}%"),
                Product.productVendor.ilike(f"%{q}%"),
                Product.productDescription.ilike(f"%{q}%")
            )
        )
    return query.limit(50).all()
