from sqlalchemy.orm import Session
from sqlalchemy import text
from app.core.config import settings
import google.generativeai as genai

# Configure Gemini
if settings.GOOGLE_API_KEY:
    genai.configure(api_key=settings.GOOGLE_API_KEY)
    
class AIService:
    def __init__(self, db: Session):
        self.db = db
        # We define a basic schema context so Gemini knows what tables and columns exist
        self.schema_context = """
        Database Schema for ClassicModels:
        - customers: customerNumber (PK), customerName, contactLastName, contactFirstName, phone, addressLine1, city, state, postalCode, country, creditLimit.
        - orders: orderNumber (PK), orderDate, requiredDate, shippedDate, status, comments, customerNumber (FK).
        - orderdetails: orderNumber (PK/FK), productCode (PK/FK), quantityOrdered, priceEach, orderLineNumber.
        - products: productCode (PK), productName, productLine (FK), productScale, productVendor, productDescription, quantityInStock, buyPrice, MSRP.
        - payments: customerNumber (PK/FK), checkNumber (PK), paymentDate, amount.
        """
        
    def process_query(self, user_query: str):
        if not settings.GOOGLE_API_KEY:
            return "Vui lòng cấu hình GOOGLE_API_KEY trong file .env để sử dụng AI Chatbot thực tế."
            
        # Use Gemini 2.0 Flash for speed and intelligence
        model = genai.GenerativeModel('gemini-2.0-flash')
        
        prompt = f"""
        You are an expert SQL data analyst for the ClassicModels database.
        
        {self.schema_context}
        
        Task: Translate the user's natural language request (Vietnamese or English) into a valid MySQL SELECT query.
        
        Rules:
        1. Return ONLY the raw SQL code. No markdown (no ```sql), no explanation.
        2. Use backticks for table and column names if needed.
        3. For date comparisons, use standard MySQL functions like YEAR(), MONTH(), etc.
        4. Focus on accuracy: ensure foreign key joins are correct if multiple tables are needed.
        5. For "Sắp xếp" (Sorting) or "Cao nhất/Thoấp nhất" (Min/Max), use ORDER BY and LIMIT.
        
        User Request: {user_query}
        """
        
        try:
            # 1. Ask Gemini to generate the SQL
            response = model.generate_content(prompt)
            if not response.text:
                 return "AI không thể tạo câu truy vấn SQL. Vui lòng thử lại với yêu cầu khác."
                 
            raw_sql = response.text.replace("```sql", "").replace("```", "").strip()
            
            # Security: Allow only SELECT
            if not raw_sql.lower().startswith("select"):
                return f"Quyền truy cập bị từ chối. Câu lệnh không an toàn: {raw_sql}"
                
            # 2. Execute SQL
            result = self.db.execute(text(raw_sql)).fetchall()
            
            if not result:
                return "Không tìm thấy dữ liệu phù hợp trong cơ sở dữ liệu."
            
            # 3. Summarize in Vietnamese
            summarize_prompt = f"""
            The user asked: "{user_query}"
            The database returned: {result}
            
            Provide a clean, concise, and helpful summary of this data in Vietnamese. 
            Format numbers and currency ($) clearly.
            """
            final_response = model.generate_content(summarize_prompt)
            return final_response.text
            
        except Exception as e:
            return f"Lỗi AI: {str(e)}"

def get_ai_service(db: Session):
    return AIService(db)
