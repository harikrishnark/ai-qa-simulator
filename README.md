# Gigafactory QA Simulator: AI-Driven Defect Detection

![Status](https://img.shields.io/badge/Status-Active-emerald)
![Python](https://img.shields.io/badge/Backend-FastAPI%20%7C%20Python-3776AB?logo=python)
![Next.js](https://img.shields.io/badge/Frontend-Next.js%20%7C%20React-000000?logo=next.js)
![OpenCV](https://img.shields.io/badge/Vision-OpenCV-5C3EE8?logo=opencv)

A full-stack quality assurance simulator designed to identify physical manufacturing defects (like scratches, micro-fractures, or cracks on metal parts) using computer vision. 

Built to bridge the gap between physical factory operations and automated software testing, this tool simulates the HUD (Heads-Up Display) that a technician would use on an advanced manufacturing floor (e.g., Gigafactory).

## 🚀 Features

- **Automated Visual Inspection:** Upload high-resolution images of physical parts.
- **Computer Vision Processing:** Utilizes OpenCV's Canny Edge Detection to filter out noise and locate sudden, sharp anomalies that indicate structural defects.
- **Real-Time Operational Logging:** A Next.js frontend that instantly updates the "Operational Shift Report", logging defects and raising QA alerts automatically.
- **Bounding Box Telemetry:** Draws precise bounding boxes around detected anomalies so technicians can visually confirm the failure point.

## 🛠️ Architecture

The project is split into two independent microservices:

1. **Backend (`/backend`) - The "Brain"**
   - Built with Python and **FastAPI**.
   - Processes incoming images using `numpy` and **OpenCV**.
   - Applies Gaussian blur, executes edge detection, calculates contours, and flags parts that violate the quality threshold.

2. **Frontend (`/frontend`) - The "Dashboard"**
   - Built with **Next.js** (React) and **Tailwind CSS**.
   - Designed with an industrial, high-contrast dark mode UI intended for factory floor visibility.
   - Handles file uploads via `FormData` and displays Base64 encoded telemetry data.

## ⚙️ How to Run Locally

### 1. Start the Backend (Python/FastAPI)
```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python3 main.py
```
*The API will be live at `http://localhost:8000`*

### 2. Start the Frontend (Next.js)
```bash
cd frontend
npm install
npm run dev
```
*The Dashboard will be live at `http://localhost:3000`*

## 💡 Why I Built This
With over 3 years of experience executing strict SOPs and handling intense physical logistics in high-pressure environments, I know exactly where human bottlenecks occur. I built this simulator to practice my Computer Science skills by automating the exact type of visual quality assurance tasks I used to see on the floor. 

---
*Created by Harikrishna Raj*
*Berlin, Germany*
