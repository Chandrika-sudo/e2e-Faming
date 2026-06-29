# E2E Farming Machine Learning Service

This service contains high-fidelity Machine Learning (ML) models built with **FastAPI** (Python), **XGBoost**, **Random Forest**, and other modern ML frameworks. The Node/Express backend communicates with this service over HTTP/Axios at `http://localhost:8000`.

---

## 📂 Project Structure

```
ml-service/
├── main.py            # FastAPI entrypoint exposing Farmer & Buyer APIs
├── train.py           # ML Model training script (generates serialized model artifacts)
├── predict.py         # Model load & inference functions with high-fidelity fallbacks
└── requirements.txt   # Python dependency list
```

---

## 🛠️ Setup Instructions (Local Execution)

Follow these steps to set up and run the ML Service locally alongside the Express server.

### 1. Prerequisites
Ensure you have **Python 3.9+** installed on your system.

### 2. Create Python Virtual Environment
Navigate to the `ml-service` directory and initialize a virtual environment:
```bash
cd ml-service
python -m venv venv
```

### 3. Activate Virtual Environment
- **On Windows (PowerShell):**
  ```powershell
  .\venv\Scripts\Activate.ps1
  ```
- **On macOS/Linux:**
  ```bash
  source venv/bin/activate
  ```

### 4. Install Dependencies
Run the following command to install all machine learning, math, and API dependencies from `requirements.txt`:
```bash
pip install -r requirements.txt
```

### 5. Train the ML Models
Train the models using the generated mock-datasets (designed to replicate AGMARKNET, PlantVillage, Crop Yield, and MovieLens):
```bash
python train.py
```
This generates and serializes standard model files (`.joblib`) into the `models/` directory.

### 6. Start the FastAPI Dev Server
Launch the FastAPI development server with hot-reload enabled on port `8000`:
```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```
The FastAPI documentation will be available at `http://localhost:8000/docs`.

---

## 🚀 Express Backend Integration

The Express backend connects seamlessly to the FastAPI instance.

- **FastAPI Endpoint Base:** `http://localhost:8000`
- **Controller File:** `/backend/controllers/mlController.js`
- **Router Endpoint Prefix:** `/api/ml/*`

### Supported API Endpoints
All routes are protected by the `protect` user authentication middleware:

| Role | Metric | Algorithm | Endpoint | Method |
| :--- | :--- | :--- | :--- | :--- |
| **Farmer** | Crop Price Prediction | **XGBoost** | `/api/ml/price` | `POST` |
| **Farmer** | Disease Detection | **EfficientNet-B0** | `/api/ml/disease` | `POST` |
| **Farmer** | Yield Prediction | **Random Forest** | `/api/ml/yield` | `POST` |
| **Buyer** | Collaborative Filtering | **KNN / SVD** | `/api/ml/recommendation` | `GET` |
| **Buyer** | Demand Forecasting | **Prophet** | `/api/ml/demand` | `GET` |
| **Buyer** | Review Sentiment | **DistilBERT** | `/api/ml/review` | `POST` |

*Note: In development or cloud environments where FastAPI is offline, the Node.js server automatically runs identical high-fidelity JS-side fallbacks so your application UI never breaks.*
