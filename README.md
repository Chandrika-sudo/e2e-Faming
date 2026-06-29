#  FarmConnect AI

### AI-Powered Direct Farmer-to-Consumer Marketplace

FarmConnect AI is a full-stack MERN application designed to bridge the gap between farmers and consumers by enabling direct crop trading without intermediaries. The platform provides dedicated dashboards for farmers and buyers, AI-assisted decision-making tools, and an intuitive mobile-friendly experience aimed at first-time smartphone users.

---

#  Features

## Authentication & User Management

* JWT-based Authentication
* Secure Password Hashing using bcrypt
* Role-based Access Control
* Multi-role Support (`buyer`, `farmer`)
* Persistent Sessions
* Protected Routes
* Refresh Token Mechanism

---

##  Farmer Dashboard

* Product Management
* Inventory Tracking
* Order Management
* Sales Analytics
* Notifications
* Buyer Mode Access
* Crop Listings with Image Uploads
* Profile Management

---

##  Buyer Dashboard

* Marketplace Browsing
* Search and Filtering
* Cart Management
* Wishlist
* Order Tracking
* Reviews and Ratings
* Personalized Recommendations *(Work in Progress)*
* Demand Insights *(Work in Progress)*

---

## Marketplace Features

* Direct Farmer-to-Consumer Transactions
* No Brokerage or Middlemen
* Category Filters
* Crop Search
* Wishlist System
* Shopping Cart
* Review System
* Order History

---

#  AI & Machine Learning

The platform aims to integrate machine learning models to assist both farmers and buyers in making informed decisions.

##  Farmer Side Models

### Crop Price Prediction *(In Progress)*

**Model:** XGBoost

**Dataset:** AGMARKNET Crop Price Dataset

**Expected Inputs**

* Crop Name
* District
* Market
* Arrival Quantity
* Month
* Year

**Expected Output**

* Current Market Price
* Predicted Price (7 Days Ahead)
* Recommendation to Sell or Wait

---

### Plant Disease Detection *(In Progress)*

**Model:** EfficientNet-B0

**Dataset:** PlantVillage

**Expected Output**

* Disease Name
* Confidence Score
* Treatment Recommendation

---

### Crop Yield Prediction *(In Progress)*

**Model:** Random Forest Regressor

**Dataset:** Crop Yield Prediction Dataset

**Expected Output**

* Expected Harvest Quantity
* Yield Confidence Interval

---

##  Buyer Side Models

### Recommendation Engine *(In Progress)*

**Techniques**

* Collaborative Filtering
* KNN
* Cosine Similarity

Purpose:
Recommend crops based on previous purchase history and user preferences.

---

### Demand Forecasting *(In Progress)*

**Model:** Prophet

Purpose:
Forecast demand trends using historical order data.

---

### Review Sentiment Analysis *(In Progress)*

**Model:** DistilBERT

Purpose:
Analyze customer reviews and classify sentiment into:

* Positive
* Neutral
* Negative

---

#  Tech Stack

### Frontend

* React.js
* Vite
* TailwindCSS
* Shadcn UI
* Zustand

### Backend

* Node.js
* Express.js
* MongoDB Atlas
* Mongoose
* JWT Authentication

### Machine Learning

* Python
* FastAPI
* XGBoost
* Random Forest
* EfficientNet-B0
* Prophet
* HuggingFace Transformers

---

#  Project Structure

```text
e2e Farming-AI/

frontend/
backend/
ml-service/

frontend/
├── components/
├── pages/
├── hooks/
├── layouts/
├── services/
├── store/

backend/
├── controllers/
├── middleware/
├── models/
├── routes/
├── utils/

ml-service/
├── main.py
├── train_price.py
├── train_yield.py
├── train_disease.py
├── train_recommendation.py
├── train_sentiment.py
├── train_prophet.py
```

# ⚙️ Installation

### Backend

```bash
cd backend
npm install
npm run dev
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

### ML Service *(Current Progress)*

```bash
cd ml-service

python -m venv venv

venv\Scripts\activate

pip install -r requirements.txt

uvicorn main:app --reload
```

---

#  Current Progress

### Completed

* JWT Authentication
* MongoDB Integration
* Farmer Dashboard
* Buyer Dashboard
* Marketplace
* Cart and Wishlist
* Product CRUD
* Order Management
* Responsive UI

### In Progress

* Crop Price Prediction
* Disease Detection
* Yield Prediction
* Recommendation Engine
* Demand Forecasting
* Review Sentiment Analysis

---

#  Future Enhancements

* Multilingual Support (Gujarati, Hindi)
* Voice-guided Navigation
* Real-time Chat between Farmers and Buyers
* Negotiation Assistance
* AI-powered Market Insights
* Farmer Verification Workflow
* Government Scheme Recommendations

---

#  Author

Developed as a portfolio project to demonstrate proficiency in:

* Full Stack Web Development
* Machine Learning Integration
* REST API Design
* Authentication & Authorization
* Recommendation Systems
* Computer Vision
* Time Series Forecasting
* Natural Language Processing
