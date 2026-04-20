# ClassicModels Analytics Pro 🚀

Giao diện quản trị thông minh (Business Intelligence System) tích hợp Trợ lý AI và Phân tích chuyên sâu dựa trên cơ sở dữ liệu `Classicmodels`.

![Dashboard Banner](./docs/screenshots/dashboard.png)

## 🌟 Tính năng nổi bật

- **Trợ lý AI Gemini 2.0**: Chatbot thông minh có khả năng truy vấn dữ liệu trực tiếp bằng ngôn ngữ tự nhiên (Tiếng Việt & Tiếng Anh).
- **Phân tích Pivot chuyên sâu**: Công cụ kéo thả (Drag & Drop) thông minh với chế độ Heatmap, hỗ trợ phân tích đa chiều về doanh số, sản phẩm và khách hàng.
- **Quản lý dữ liệu thời gian thực**: Tìm kiếm (Search) và lọc (Filter) dữ liệu (Customers, Orders, Products) trực tiếp từ Backend với cơ chế Debounce tối ưu.
- **Giao diện Premium**: Hỗ trợ Light/Dark Mode với dải màu Slate hiện đại, độ tương phản cao, chuẩn UI/UX.
- **Kiến trúc Modern**: React + FastAPI + MySQL + Gemini SDK.

---

## 🏗️ Cấu trúc dự án

```text
Web_site/
├── frontend/               # React + Vite + Tailwind CSS
│   ├── src/
│   │   ├── features/       # Các module chính (Analytics, Chatbot, Data)
│   │   ├── components/     # UI Components chung (Layout, Sidebar, Header)
│   │   ├── services/       # API Clients (Axios)
│   │   └── hooks/          # Custom Hooks (useDebounce, theme)
├── backend/                # Python FastAPI
│   ├── app/
│   │   ├── api/            # API Endpoints (V1)
│   │   ├── models/         # SQLAlchemy Models
│   │   └── services/       # AI Service (Gemini 2.0 Flash)
└── docker-compose.yml      # Cấu hình Docker cho toàn bộ hệ thống
```

---

## 📊 Quy trình hoạt động (Architecture)

```mermaid
graph TD
    User((User)) -->|Browser| React[React Frontend]
    React -->|API Request| FastAPI[FastAPI Backend]
    FastAPI -->|Query| AI[Gemini 2.0 AI Service]
    AI -->|SQL Generation| FastAPI
    FastAPI -->|Execute SQL| MySQL[(MySQL Database)]
    MySQL -->|Results| FastAPI
    FastAPI -->|JSON Response| React
    React -->|Render| View[Dashboard / Pivot Table]
```

---

## 🖼️ Hình ảnh sản phẩm

### 🌚 Deep Dark Mode & Analytics
Hệ thống sử dụng dải màu Slate-950 sâu, tinh tế, mang lại cảm giác cao cấp.
![Analytics Heatmap](./docs/screenshots/analytics.png)

### 🤖 AI Chatbot Assistant
Tích hợp Gemini 2.0 Flash giúp trả lời các câu hỏi về doanh thu, khách hàng một cách chính xác.
![Chatbot](./docs/screenshots/chatbot.png)

### 🛡️ Quản lý dữ liệu Premium
Contrast cực cao, hỗ trợ Light Mode chuẩn mực giúp trải nghiệm người dùng tối ưu.
![Theme Demo](./docs/screenshots/theme_demo.webp)

---

## 🚀 Hướng dẫn cài đặt

### 1. Yêu cầu hệ thống
- Docker & Docker Compose
- Google Gemini API Key

### 2. Triển khai nhanh
```bash
# Clone repository
git clone https://github.com/congkx123789/Web_site.git
cd Web_site

# Thiết lập API Key trong file .env
echo "GOOGLE_API_KEY=your_key_here" > backend/.env

# Chạy hệ thống
docker-compose up --build
```

Hệ thống sẽ khả dụng tại:
- Frontend: `http://localhost:3000`
- Backend API Docs: `http://localhost:8000/docs`

---
**Phát triển bởi CongKx**
