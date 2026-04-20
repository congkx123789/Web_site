from fastapi import APIRouter
from app.api.v1.endpoints import customers, orders, products, statistics, chatbot

api_router = APIRouter()
api_router.include_router(customers.router, prefix="/customers", tags=["customers"])
api_router.include_router(orders.router, prefix="/orders", tags=["orders"])
api_router.include_router(products.router, prefix="/products", tags=["products"])
api_router.include_router(statistics.router, prefix="/statistics", tags=["statistics"])
api_router.include_router(chatbot.router, prefix="/chatbot", tags=["chatbot"])
