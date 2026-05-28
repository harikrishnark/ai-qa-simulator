"use client";

import { useState } from "react";
import Image from "next/image";

export default function Home() {
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedImage(file);
      setPreviewUrl(URL.createObjectURL(file));
      setResult(null); // clear previous results
    }
  };

  const analyzeImage = async () => {
    if (!selectedImage) return;

    setLoading(true);
    const formData = new FormData();
    formData.append("file", selectedImage);

    try {
      const response = await fetch("http://localhost:8000/analyze-part", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Failed to analyze image");
      }

      const data = await response.json();
      setResult(data);
    } catch (error) {
      console.error("Error analyzing image:", error);
      alert("Error connecting to the backend QA system.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 p-8 font-sans">
      <div className="max-w-6xl mx-auto">
        <header className="mb-10 pb-6 border-b border-neutral-800 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Gigafactory QA Pipeline</h1>
            <p className="text-neutral-400">Automated Defect Detection & Shift Reporting</p>
          </div>
          <div className="px-4 py-2 bg-neutral-900 rounded-lg border border-neutral-800 text-sm font-mono text-neutral-400">
            STATION: QA-VISION-01 <span className="text-emerald-500 ml-2">● ONLINE</span>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Upload Section */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-neutral-900 rounded-xl p-6 border border-neutral-800 shadow-xl">
              <h2 className="text-xl font-semibold mb-4 text-white">Input Feed</h2>
              
              <div className="flex flex-col gap-4">
                <label className="flex flex-col items-center justify-center w-full h-48 border-2 border-neutral-700 border-dashed rounded-lg cursor-pointer bg-neutral-950 hover:bg-neutral-900 transition-colors">
                  <div className="flex flex-col items-center justify-center pt-5 pb-6 text-neutral-400">
                    <svg className="w-8 h-8 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                    </svg>
                    <p className="mb-2 text-sm font-semibold">Click to upload part image</p>
                    <p className="text-xs">PNG, JPG, JPEG</p>
                  </div>
                  <input type="file" className="hidden" accept="image/*" onChange={handleImageChange} />
                </label>

                {previewUrl && (
                  <button 
                    onClick={analyzeImage}
                    disabled={loading}
                    className="w-full py-3 px-4 bg-white text-black font-bold rounded-lg hover:bg-neutral-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                  >
                    {loading ? (
                      <>
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-black" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Running Diagnostics...
                      </>
                    ) : 'Run Analysis Sequence'}
                  </button>
                )}
              </div>
            </div>
            
            {/* System Log */}
            <div className="bg-neutral-900 rounded-xl p-6 border border-neutral-800 shadow-xl h-64 overflow-y-auto font-mono text-sm">
               <h3 className="text-white font-bold mb-3 border-b border-neutral-800 pb-2">Operational Log</h3>
               <div className="space-y-2">
                 <p className="text-emerald-500">[SYSTEM] Backend connected successfully.</p>
                 <p className="text-neutral-400">[SYSTEM] Awaiting visual input...</p>
                 {selectedImage && <p className="text-blue-400">[UPLOAD] Loaded: {selectedImage.name}</p>}
                 {loading && <p className="text-yellow-400">[PROCESS] Executing edge detection neural filter...</p>}
                 {result && (
                   <p className={result.defect_found ? "text-red-500" : "text-emerald-500"}>
                     [RESULT] Status: {result.status} | Anomalies: {result.defect_count}
                   </p>
                 )}
               </div>
            </div>
          </div>

          {/* Visualization Section */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-neutral-900 rounded-xl p-6 border border-neutral-800 shadow-xl min-h-[600px] flex flex-col">
              <h2 className="text-xl font-semibold mb-4 text-white">Visual Telemetry</h2>
              
              <div className="flex-1 bg-neutral-950 rounded-lg border border-neutral-800 flex items-center justify-center p-4 relative overflow-hidden">
                {!previewUrl && !result && (
                  <div className="text-neutral-600 flex flex-col items-center">
                    <svg className="w-16 h-16 mb-4 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                    NO DATA FEED
                  </div>
                )}

                {previewUrl && !result && (
                  <img src={previewUrl} alt="Preview" className="max-w-full max-h-[500px] object-contain rounded" />
                )}

                {result && (
                  <img src={`data:image/jpeg;base64,${result.processed_image_b64}`} alt="Processed" className="max-w-full max-h-[500px] object-contain rounded" />
                )}
                
                {/* HUD Overlay */}
                {result && (
                  <div className="absolute top-4 right-4 flex flex-col items-end gap-2">
                    <div className={`px-4 py-2 font-bold font-mono rounded ${result.defect_found ? 'bg-red-500/20 text-red-500 border border-red-500/50' : 'bg-emerald-500/20 text-emerald-500 border border-emerald-500/50'}`}>
                      {result.status}
                    </div>
                    {result.defect_found && (
                      <div className="px-3 py-1 bg-neutral-900/80 backdrop-blur text-red-400 text-sm font-mono border border-neutral-800 rounded">
                        DEFECTS: {result.defect_count}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
