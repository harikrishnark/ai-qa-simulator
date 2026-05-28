from fastapi import FastAPI, File, UploadFile
from fastapi.middleware.cors import CORSMiddleware
import cv2
import numpy as np
import base64
from typing import Dict

app = FastAPI(title="Gigafactory Defect Detection API")

# Allow CORS for the frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

def process_image_for_defects(image_bytes: bytes) -> tuple[str, bool, int]:
    # Convert bytes to numpy array
    nparr = np.frombuffer(image_bytes, np.uint8)
    # Decode image
    img = cv2.imdecode(nparr, cv2.IMREAD_COLOR)
    
    # Convert to grayscale
    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
    
    # Apply Gaussian Blur to reduce noise
    blurred = cv2.GaussianBlur(gray, (5, 5), 0)
    
    # Canny Edge Detection to simulate finding cracks/scratches
    edges = cv2.Canny(blurred, 50, 150)
    
    # Find contours (defects)
    contours, _ = cv2.findContours(edges, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
    
    defect_found = False
    defect_count = 0
    
    # Draw red bounding boxes around significant defects
    for contour in contours:
        if cv2.contourArea(contour) > 50: # Threshold for defect size
            defect_found = True
            defect_count += 1
            x, y, w, h = cv2.boundingRect(contour)
            cv2.rectangle(img, (x, y), (x+w, y+h), (0, 0, 255), 2)
            cv2.putText(img, 'DEFECT', (x, y-10), cv2.FONT_HERSHEY_SIMPLEX, 0.5, (0, 0, 255), 2)

    # Encode processed image back to base64
    _, buffer = cv2.imencode('.jpg', img)
    img_base64 = base64.b64encode(buffer).decode('utf-8')
    
    return img_base64, defect_found, defect_count

@app.post("/analyze-part")
async def analyze_part(file: UploadFile = File(...)) -> Dict:
    contents = await file.read()
    
    processed_base64, has_defect, count = process_image_for_defects(contents)
    
    return {
        "filename": file.filename,
        "defect_found": has_defect,
        "defect_count": count,
        "status": "REJECT - QA ALERT" if has_defect else "PASS - SOP COMPLIANT",
        "processed_image_b64": processed_base64
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
