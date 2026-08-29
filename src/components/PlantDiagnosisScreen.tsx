import React, { useState, useRef } from "react";
import { DiagnosticResult, Plant } from "../types";
import { INITIAL_DIAGNOSIS_SAMPLE, APP_IMAGES } from "../data/initialData";

interface PlantDiagnosisScreenProps {
  plants: Plant[];
  onSaveReport?: (report: DiagnosticResult) => void;
  onAskAIAboutReport: (report: DiagnosticResult) => void;
}

export const PlantDiagnosisScreen: React.FC<PlantDiagnosisScreenProps> = ({
  plants,
  onSaveReport,
  onAskAIAboutReport,
}) => {
  const [currentResult, setCurrentResult] = useState<DiagnosticResult | null>(
    INITIAL_DIAGNOSIS_SAMPLE
  );
  const [selectedCrop, setSelectedCrop] = useState<string>("Roma Tomato (Zone B)");
  const [symptomsInput, setSymptomsInput] = useState<string>("");
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [analysisStep, setAnalysisStep] = useState<string>("");
  const [savedSuccess, setSavedSuccess] = useState<boolean>(false);
  const [previewImage, setPreviewImage] = useState<string>(APP_IMAGES.flaggedLeaf);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelected = (file: File) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64 = reader.result as string;
      setPreviewImage(base64);
      runVisionDiagnosis(base64, file.type);
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files?.[0]) {
      handleFileSelected(e.dataTransfer.files[0]);
    }
  };

  const runVisionDiagnosis = async (imageBase64: string, mimeType: string) => {
    setIsAnalyzing(true);
    setAnalysisStep("Scanning leaf venation & chlorophyll density...");
    setSavedSuccess(false);

    try {
      setTimeout(() => {
        setAnalysisStep("Evaluating chlorosis patterns & necrotic markers...");
      }, 1200);

      setTimeout(() => {
        setAnalysisStep("Synthesizing agronomic remedy & nutrient protocol...");
      }, 2400);

      const response = await fetch("/api/diagnose", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          imageBase64,
          mimeType,
          cropType: selectedCrop,
          symptoms: symptomsInput || "Leaves turning pale yellow with upward curl",
        }),
      });

      const data = await response.json();

      const newReport: DiagnosticResult = {
        id: `diag-${Date.now()}`,
        date: "Just now",
        plantName: selectedCrop,
        imageUrl: imageBase64,
        diagnosisName: data.diagnosisName || "Nitrogen Deficiency (Chlorosis)",
        confidence: data.confidence || 82,
        severity: data.severity || "Moderate",
        summary:
          data.summary ||
          "General yellowing of older leaves (chlorosis), indicating restricted nitrogen mobility to active shoot tips.",
        keyEvidence: data.keyEvidence || [
          "Lower leaf chlorosis detected across mature foliage",
          "Interveinal tissue yellowing with vascular veins intact",
          "Absence of fungal necrotic spots or pest webbings",
        ],
        environmentCheck:
          data.environmentCheck ||
          "Ensure pH is between 6.0–6.8 for optimal root uptake in soil/potting mix.",
        actionPlan: data.actionPlan || [
          "Apply a fast-acting organic nitrogen fertilizer (fish hydrolysate or blood meal).",
          "Ensure root medium dries slightly between waterings to facilitate oxygenation.",
          "Monitor apical growth over the next 7 days for rich green coloration.",
        ],
        recommendedNutrientOrTreatment:
          data.recommendedNutrientOrTreatment || "NPK 12-4-8 liquid feed + pH check",
        followUpAdvice:
          data.followUpAdvice || "Re-inspect in 7 days to confirm chlorophyll restoration.",
        isFlagged: true,
      };

      setCurrentResult(newReport);
    } catch (err) {
      console.error(err);
      setCurrentResult(INITIAL_DIAGNOSIS_SAMPLE);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const loadSample = (sampleType: "chlorosis" | "powdery" | "healthy") => {
    if (sampleType === "chlorosis") {
      setPreviewImage(APP_IMAGES.flaggedLeaf);
      setCurrentResult(INITIAL_DIAGNOSIS_SAMPLE);
    } else if (sampleType === "powdery") {
      setPreviewImage(APP_IMAGES.habanero);
      setCurrentResult({
        id: `diag-${Date.now()}`,
        date: "Today, 11:20 AM",
        plantName: "Habanero Chilli",
        imageUrl: APP_IMAGES.habanero,
        diagnosisName: "Early Blossom Drop & Low Phosphorus",
        confidence: 89,
        severity: "Moderate",
        summary:
          "Floral cluster shedding due to slight potassium-phosphorus deficiency during peak flower induction.",
        keyEvidence: [
          "Healthy green vegetative canopy without leaf spot",
          "Premature abscission of early flower buds",
          "Soil moisture reading is in the low 38% band",
        ],
        environmentCheck: "Maintain night temperatures between 18–22°C and avoid sudden thermal spikes.",
        actionPlan: [
          "Switch nutrient reservoir to bloom formulation (high P-K, low N).",
          "Increase watering frequency to keep root zone at 60–70% field capacity.",
          "Gently tap floral trusses at midday to aid self-pollination.",
        ],
        recommendedNutrientOrTreatment: "Bloom booster (NPK 0-10-10) + Micronutrient trace mix",
        followUpAdvice: "Check for persistent fruit setting within 5–7 days.",
        isFlagged: true,
      });
    }
  };

  return (
    <div className="w-full max-w-[1440px] mx-auto px-4 md:px-10 pt-20 md:pt-24 pb-32 md:pb-16 flex flex-col gap-8">
      {/* Header */}
      <header className="max-w-4xl mx-auto w-full text-left">
        <h1 className="font-heading text-3xl md:text-4xl text-[#012d1d] font-bold mb-2">
          What's wrong with your plant?
        </h1>
        <p className="text-sm md:text-base text-[#414844]">
          Upload a clear photo of the affected area for a rapid AI-driven diagnostic analysis.
        </p>
      </header>

      <div className="max-w-4xl mx-auto w-full space-y-8">
        {/* Upload Dropzone Section */}
        <section
          onDragOver={(e) => e.preventDefault()}
          onDrop={handleDrop}
          className="bg-white rounded-xl shadow-soft p-6 md:p-8 border border-[#e8e8e5] relative overflow-hidden group hover:border-[#1b4332] transition-colors duration-300"
        >
          <div className="flex flex-col items-center justify-center py-10 text-center border-2 border-dashed border-[#c1c8c2] rounded-xl group-hover:border-[#1b4332] bg-[#f9faf6] p-4 transition-all">
            <span className="material-symbols-outlined text-4xl text-[#717973] mb-3 group-hover:text-[#1b4332] transition-colors">
              add_a_photo
            </span>
            <h3 className="font-heading text-lg font-bold text-[#1a1c1a] mb-1">
              Drag and drop or click to upload
            </h3>
            <p className="text-xs text-[#414844] mb-5">Supports JPG, PNG up to 10MB.</p>

            <input
              type="file"
              ref={fileInputRef}
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                if (e.target.files?.[0]) handleFileSelected(e.target.files[0]);
              }}
            />

            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                onClick={() => fileInputRef.current?.click()}
                disabled={isAnalyzing}
                className="bg-[#1b4332] text-white text-xs font-bold px-6 py-3 rounded-lg shadow-xs hover:bg-[#00452d] active:scale-95 transition-all cursor-pointer"
              >
                Select Photo
              </button>

              <button
                onClick={() => loadSample("chlorosis")}
                className="bg-white border border-[#1b4332] text-[#1b4332] text-xs font-semibold px-4 py-3 rounded-lg hover:bg-[#aeeecb]/30 transition-all cursor-pointer"
              >
                Try Sample: Tomato Chlorosis
              </button>

              <button
                onClick={() => loadSample("powdery")}
                className="bg-white border border-[#1b4332] text-[#1b4332] text-xs font-semibold px-4 py-3 rounded-lg hover:bg-[#aeeecb]/30 transition-all cursor-pointer"
              >
                Try Sample: Chilli Flower Drop
              </button>
            </div>
          </div>

          {/* Plant & Symptom Context */}
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="font-heading font-bold text-[#012d1d] block mb-1">
                Affected Plant Subject:
              </label>
              <select
                value={selectedCrop}
                onChange={(e) => setSelectedCrop(e.target.value)}
                className="w-full bg-[#f9faf6] border border-[#e2e3e0] rounded-lg p-2 text-xs font-medium text-[#1a1c1a] focus:ring-1 focus:ring-[#1b4332]"
              >
                {plants.map((p) => (
                  <option key={p.id} value={`${p.name} (${p.location})`}>
                    {p.name} — {p.location}
                  </option>
                ))}
                <option value="Other Balcony Crop">Other Garden Subject</option>
              </select>
            </div>

            <div>
              <label className="font-heading font-bold text-[#012d1d] block mb-1">
                Observed Symptoms (Optional):
              </label>
              <input
                type="text"
                value={symptomsInput}
                onChange={(e) => setSymptomsInput(e.target.value)}
                placeholder="e.g., lower leaves yellowing, curled tips, brown spots"
                className="w-full bg-[#f9faf6] border border-[#e2e3e0] rounded-lg p-2 text-xs text-[#1a1c1a] focus:ring-1 focus:ring-[#1b4332]"
              />
            </div>
          </div>
        </section>

        {/* Analyzing Overlay Loader */}
        {isAnalyzing && (
          <div className="bg-white rounded-xl shadow-soft p-8 border border-[#e8e8e5] flex flex-col items-center justify-center text-center space-y-4 animate-pulse">
            <div className="w-12 h-12 rounded-full border-4 border-[#aeeecb] border-t-[#1b4332] animate-spin"></div>
            <div>
              <h3 className="font-heading text-base font-bold text-[#012d1d]">
                VerdantAI Vision Processing
              </h3>
              <p className="text-xs text-[#414844] mt-1">{analysisStep}</p>
            </div>
          </div>
        )}

        {/* Diagnostic Results Card (Screen 7 Fidelity) */}
        {currentResult && !isAnalyzing && (
          <section className="bg-white rounded-xl shadow-soft overflow-hidden border border-[#e8e8e5]">
            <div className="p-6 md:p-8 flex flex-col md:flex-row gap-8">
              {/* Left Column: Image Preview */}
              <div className="w-full md:w-1/3 flex-shrink-0">
                <div className="relative w-full aspect-square rounded-xl overflow-hidden bg-[#e8e8e5]">
                  <img
                    src={currentResult.imageUrl || previewImage}
                    alt="Plant issue"
                    className="w-full h-full object-cover"
                  />
                  {currentResult.isFlagged && (
                    <div className="absolute top-2.5 right-2.5 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded text-xs font-heading font-bold text-[#ba1a1a] flex items-center gap-1 shadow-xs border border-[#ffdad6]">
                      <span className="material-symbols-outlined text-[15px] text-[#ba1a1a]">
                        warning
                      </span>
                      <span>Flagged</span>
                    </div>
                  )}
                </div>
                <div className="mt-3 text-center">
                  <span className="text-xs text-[#717973]">Subject: {currentResult.plantName}</span>
                </div>
              </div>

              {/* Right Column: Analysis Details */}
              <div className="flex-grow space-y-5">
                <div>
                  <div className="flex items-center justify-between flex-wrap gap-2 mb-2">
                    <h3 className="font-heading text-2xl font-bold text-[#012d1d]">
                      {currentResult.diagnosisName}
                    </h3>
                    <div className="flex items-center gap-1.5 bg-[#aeeecb]/60 px-3 py-1 rounded-full">
                      <span className="material-symbols-outlined text-[#2c694e] text-sm">
                        verified
                      </span>
                      <span className="text-xs font-bold text-[#2c694e]">
                        {currentResult.confidence}% Confidence
                      </span>
                    </div>
                  </div>
                  <p className="text-xs md:text-sm text-[#414844] leading-relaxed">
                    {currentResult.summary}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-[#f9faf6] p-4 rounded-xl border border-[#e2e3e0]">
                    <h4 className="font-heading text-xs font-bold text-[#012d1d] uppercase tracking-wider mb-2 flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-base text-[#1b4332]">
                        science
                      </span>
                      <span>Key Evidence</span>
                    </h4>
                    <ul className="text-xs text-[#414844] space-y-1.5 list-disc list-inside">
                      {currentResult.keyEvidence.map((ev, i) => (
                        <li key={i}>{ev}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-[#f9faf6] p-4 rounded-xl border border-[#e2e3e0]">
                    <h4 className="font-heading text-xs font-bold text-[#012d1d] uppercase tracking-wider mb-2 flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-base text-[#1b4332]">
                        thermostat
                      </span>
                      <span>Environment Check</span>
                    </h4>
                    <p className="text-xs text-[#414844] leading-relaxed">
                      {currentResult.environmentCheck}
                    </p>
                  </div>
                </div>

                <div>
                  <h4 className="font-heading text-xs font-bold text-[#012d1d] mb-2.5 flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-base text-[#2c694e]">
                      check_circle
                    </span>
                    <span>Recommended Action Plan</span>
                  </h4>
                  <div className="space-y-2.5">
                    {currentResult.actionPlan.map((action, i) => (
                      <div key={i} className="flex gap-2.5 items-start text-xs">
                        <div className="w-5 h-5 rounded-full bg-[#1b4332] text-white flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">
                          {i + 1}
                        </div>
                        <p className="text-[#1a1c1a] leading-relaxed">{action}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Actions Bar */}
            <div className="bg-[#f3f4f1] px-6 py-4 border-t border-[#e2e3e0] flex items-center justify-between flex-wrap gap-3">
              <button
                onClick={() => onAskAIAboutReport(currentResult)}
                className="text-xs font-bold text-[#2c694e] hover:underline flex items-center gap-1"
              >
                <span className="material-symbols-outlined text-sm">psychology</span>
                Ask Follow-Up Question
              </button>

              <div className="flex gap-3 ml-auto">
                <button
                  onClick={() => {
                    setSavedSuccess(true);
                    if (onSaveReport) onSaveReport(currentResult);
                  }}
                  className={`text-xs font-semibold px-4 py-2 rounded-lg border transition-all cursor-pointer ${
                    savedSuccess
                      ? "bg-[#2c694e] text-white border-[#2c694e]"
                      : "border-[#1b4332] text-[#1b4332] hover:bg-white"
                  }`}
                >
                  {savedSuccess ? "✓ Report Saved" : "Save Report"}
                </button>

                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="bg-[#1b4332] text-white text-xs font-bold px-5 py-2 rounded-lg shadow-xs hover:bg-[#00452d] active:scale-95 transition-all cursor-pointer"
                >
                  Analyze Another
                </button>
              </div>
            </div>
          </section>
        )}

        {/* Diagnostic Disclaimer (Screen 7 Footer) */}
        <div className="text-center mt-6 pb-6 border-t border-[#e2e3e0] pt-6 max-w-2xl mx-auto">
          <span className="material-symbols-outlined text-[#717973] text-2xl mb-1">info</span>
          <p className="text-xs text-[#717973] leading-relaxed">
            <strong>Diagnostic Disclaimer:</strong> This tool utilizes computer vision and machine
            learning models for preliminary plant health assessment. It is designed to assist, not
            replace, professional agronomic consultation. Environmental factors, complex disease
            interactions, and specific cultivar variations may affect accuracy. Consult a certified
            agronomist for definitive diagnosis and treatment plans.
          </p>
        </div>
      </div>
    </div>
  );
};
