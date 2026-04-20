from sqlalchemy.orm import Session
from sqlalchemy import func
from ..models.all_models import Order, OrderDetail, Product, Customer
import pandas as pd

def get_sales_stats(db: Session):
    # Total Sales over time
    query = db.query(
        func.year(Order.orderDate).label("year"),
        func.month(Order.orderDate).label("month"),
        func.sum(OrderDetail.quantityOrdered * OrderDetail.priceEach).label("revenue")
    ).join(OrderDetail, Order.orderNumber == OrderDetail.orderNumber)\
     .group_by("year", "month")\
     .order_by("year", "month")
    
    results = query.all()
    # Convert to list of dicts for frontend
    return [{"period": f"{r.year}-{r.month:02d}", "revenue": float(r.revenue)} for r in results]

def get_top_customers(db: Session, limit: int = 5):
    query = db.query(
        Customer.customerName,
        func.sum(OrderDetail.quantityOrdered * OrderDetail.priceEach).label("total_spent")
    ).join(Order, Customer.customerNumber == Order.customerNumber)\
     .join(OrderDetail, Order.orderNumber == OrderDetail.orderNumber)\
     .group_by(Customer.customerName)\
     .order_by(func.sum(OrderDetail.quantityOrdered * OrderDetail.priceEach).desc())\
     .limit(limit)
    
    results = query.all()
    return [{"name": r.customerName, "value": float(r.total_spent)} for r in results]

def get_pivot_data(db: Session):
    # Data for the pivot table: Category, Product, Year, Month, Sales
    query = db.query(
        Product.productLine,
        Product.productName,
        func.year(Order.orderDate).label("year"),
        OrderDetail.quantityOrdered,
        OrderDetail.priceEach
    ).join(OrderDetail, Product.productCode == OrderDetail.productCode)\
     .join(Order, OrderDetail.orderNumber == Order.orderNumber)
    
    # We can use Pandas here for easier data structure manipulation if needed, 
    # but for raw data, returning a list of dicts is fine.
    results = query.all()
    return [
        {
            "Category": r.productLine,
            "Product": r.productName,
            "Year": r.year,
            "Sales": float(r.quantityOrdered * r.priceEach)
        } for r in results
    ]
