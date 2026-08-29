import React, { useState } from "react";
import { Plant } from "../types";

interface PlantDetailScreenProps {
  plant: Plant;
  onBack: () => void;
  onDiagnoseThisPlant: (plant: Plant) => void;
  onAskAIAboutPlant: (plant: Plant) => void;
}

export const PlantDetailScreen: React.FC<PlantDetailScreenProps> = ({
  plant,
  onBack,
  onDiagnoseThisPlant,
  onAskAIAboutPlant,
}) => {
  const [recommendationApplied, setRecommendationApplied] = useState(false);
  const [showLogsModal, setShowLogsModal] = useState(false);
  const [nutritionStatus, setNutritionStatus] = useState(plant.nutritionStatus);
  const [npkRatio, setNpkRatio] = useState(plant.npkRatio);

  const handleApplyRecommendation = () => {
    setRecommendationApplied(true);
    setNutritionStatus("High Potassium (Bloom Boost)");
    setNpkRatio("NPK 8-12-18");
  };

  return (
    <div className="w-full max-w-[1440px] mx-auto px-4 md:px-10 pt-16 md:pt-20 pb-28 md:pb-16 flex flex-col gap-6">
      {/* Top Header Navigation */}
      <header className="flex items-center justify-between py-2 border-b border-[#e2e3e0]">
        <button
          onClick={onBack}
          className="flex items-center text-[#414844] hover:text-[#012d1d] transition-colors font-heading text-sm font-semibold cursor-pointer"
        >
          <span className="material-symbols-outlined mr-1.5 text-lg">arrow_back</span>
          <span>Back to Garden</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={() => onDiagnoseThisPlant(plant)}
            className="text-xs bg-[#aeeecb] text-[#316e52] px-3 py-1.5 rounded-lg font-bold hover:bg-[#86af99] transition-colors flex items-center gap-1 cursor-pointer"
          >
            <span className="material-symbols-outlined text-sm">biotech</span>
            Scan Leaf
          </button>
          <button
            onClick={() => onAskAIAboutPlant(plant)}
            className="text-xs border border-[#1b4332] text-[#1b4332] px-3 py-1.5 rounded-lg font-semibold hover:bg-[#aeeecb]/30 transition-colors flex items-center gap-1 cursor-pointer"
          >
            <span className="material-symbols-outlined text-sm">psychology</span>
            Ask AI
          </button>
        </div>
      </header>

      {/* Main Hero Section */}
      <section className="flex flex-col md:flex-row gap-6 md:gap-8 bg-white rounded-2xl p-6 shadow-soft border border-[#e8e8e5]">
        {/* Plant Image */}
        <div className="w-full md:w-1/3 aspect-square rounded-xl overflow-hidden relative bg-[#e8e8e5]">
          <img
            src={plant.imageUrl}
            alt={plant.name}
            className="w-full h-full object-cover"
          />
          {/* Health Badge Overlay */}
          <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm rounded-full px-3.5 py-1.5 flex items-center gap-1.5 shadow-sm border border-[#aeeecb]">
            <span
              className="material-symbols-outlined text-[#2c694e] text-[18px]"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              favorite
            </span>
            <span className="text-xs text-[#012d1d] font-bold">{plant.healthIndex}% Health</span>
          </div>
        </div>

        {/* Plant Core Data */}
        <div className="w-full md:w-2/3 flex flex-col justify-center gap-4">
          <div>
            <div className="flex items-center gap-2.5 mb-2">
              <span className="px-3 py-1 bg-[#aeeecb] text-[#316e52] text-xs font-bold rounded-full uppercase tracking-wider">
                {plant.stage} Stage
              </span>
              <span className="px-3 py-1 bg-[#e8e8e5] text-[#414844] text-xs font-semibold rounded-full">
                Day {plant.daysOld}
              </span>
            </div>

            <h1 className="font-heading text-3xl md:text-4xl font-bold text-[#012d1d] mb-1">
              {plant.name}
            </h1>
            <p className="text-sm md:text-base text-[#414844] italic">{plant.scientificName}</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-2 pt-4 border-t border-[#f3f4f1]">
            <div className="flex flex-col">
              <span className="text-xs text-[#717973] font-medium">Planted On</span>
              <span className="text-sm text-[#1a1c1a] font-semibold">{plant.plantedDate}</span>
            </div>

            <div className="flex flex-col">
              <span className="text-xs text-[#717973] font-medium">Expected Harvest</span>
              <span className="text-sm text-[#1a1c1a] font-semibold">{plant.expectedHarvestDate}</span>
            </div>

            <div className="flex flex-col">
              <span className="text-xs text-[#717973] font-medium">Location</span>
              <span className="text-sm text-[#1a1c1a] font-semibold">{plant.location}</span>
            </div>

            <div className="flex flex-col">
              <span className="text-xs text-[#717973] font-medium">Batch ID</span>
              <span className="text-sm text-[#2c694e] font-semibold underline cursor-pointer">
                {plant.batchId}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Bento Grid: Care, AI, Timeline */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Environmental Care Card */}
        <section className="md:col-span-8 bg-white rounded-2xl p-6 shadow-soft border border-[#e8e8e5] flex flex-col gap-4">
          <div className="border-b border-[#f3f4f1] pb-3 flex justify-between items-center">
            <h2 className="font-heading text-xl font-bold text-[#012d1d]">Environmental Care</h2>
            <button
              onClick={() => setShowLogsModal(!showLogsModal)}
              className="text-[#2c694e] text-xs font-semibold hover:underline flex items-center gap-1 cursor-pointer"
            >
              <span>{showLogsModal ? "Hide Logs" : "View Logs"}</span>
              <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-2">
            {/* Moisture */}
            <div className="flex flex-col items-center text-center gap-2">
              <div className="w-14 h-14 rounded-full bg-[#e0f2fe] flex items-center justify-center text-[#0284c7]">
                <span
                  className="material-symbols-outlined text-[28px]"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  water_drop
                </span>
              </div>
              <div>
                <p className="text-[11px] text-[#717973] uppercase tracking-wider font-semibold">
                  Moisture
                </p>
                <p className="font-heading text-xl font-bold text-[#1a1c1a]">{plant.moisture}</p>
                <p className="text-xs text-[#2c694e] font-medium mt-0.5">{plant.moistureStatus}</p>
              </div>
            </div>

            {/* Light */}
            <div className="flex flex-col items-center text-center gap-2">
              <div className="w-14 h-14 rounded-full bg-[#fef08a] flex items-center justify-center text-[#a16207]">
                <span
                  className="material-symbols-outlined text-[28px]"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  light_mode
                </span>
              </div>
              <div>
                <p className="text-[11px] text-[#717973] uppercase tracking-wider font-semibold">
                  Light Exposure
                </p>
                <p className="font-heading text-xl font-bold text-[#1a1c1a]">
                  {plant.lightHours}
                  <span className="text-sm font-normal">h</span>
                </p>
                <p className="text-xs text-[#2c694e] font-medium mt-0.5">Direct Sun ({plant.dli})</p>
              </div>
            </div>

            {/* Temperature */}
            <div className="flex flex-col items-center text-center gap-2">
              <div className="w-14 h-14 rounded-full bg-[#fee2e2] flex items-center justify-center text-[#b91c1c]">
                <span
                  className="material-symbols-outlined text-[28px]"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  thermostat
                </span>
              </div>
              <div>
                <p className="text-[11px] text-[#717973] uppercase tracking-wider font-semibold">
                  Temperature
                </p>
                <p className="font-heading text-xl font-bold text-[#1a1c1a]">
                  {plant.temperature}°<span className="text-sm font-normal">C</span>
                </p>
                <p className="text-xs text-[#2c694e] font-medium mt-0.5">Stable Range</p>
              </div>
            </div>

            {/* Nutrition */}
            <div className="flex flex-col items-center text-center gap-2">
              <div className="w-14 h-14 rounded-full bg-[#e8e8e5] flex items-center justify-center text-[#414844]">
                <span
                  className="material-symbols-outlined text-[28px]"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  science
                </span>
              </div>
              <div>
                <p className="text-[11px] text-[#717973] uppercase tracking-wider font-semibold">
                  Nutrition
                </p>
                <p className="font-heading text-base font-bold text-[#1a1c1a] pt-0.5">
                  {nutritionStatus}
                </p>
                <p className="text-xs text-[#717973] font-medium mt-0.5">{npkRatio}</p>
              </div>
            </div>
          </div>

          {/* Environmental Logs view if expanded */}
          {showLogsModal && (
            <div className="mt-4 p-4 bg-[#f9faf6] rounded-xl border border-[#e2e3e0] text-xs space-y-2 animate-fadeIn">
              <p className="font-bold text-[#012d1d]">24-Hour Telemetry Log:</p>
              <div className="grid grid-cols-3 gap-2 text-[#414844]">
                <div>06:00 - Light turned ON • DLI baseline 1.2</div>
                <div>12:00 - Solar peak • 24.2°C • 64% moisture</div>
                <div>18:00 - Fertigation cycle #2 completed</div>
              </div>
            </div>
          )}
        </section>

        {/* AI Recommendations Card */}
        <section className="md:col-span-4 bg-[#012d1d] text-white rounded-2xl p-6 shadow-soft flex flex-col justify-between relative overflow-hidden">
          <div className="absolute -right-10 -top-10 w-40 h-40 bg-[#2c694e]/30 rounded-full blur-3xl pointer-events-none"></div>

          <div>
            <div className="flex items-center gap-2.5 mb-3 z-10">
              <div className="p-2 bg-white/10 rounded-lg">
                <span
                  className="material-symbols-outlined text-[#a5d0b9]"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  psychology
                </span>
              </div>
              <h2 className="font-heading text-lg font-bold text-[#c1ecd4]">VerdantAI Insight</h2>
            </div>

            <p className="text-xs md:text-sm text-[#c1ecd4] leading-relaxed mb-6 z-10">
              {plant.aiInsight}
            </p>
          </div>

          <button
            onClick={handleApplyRecommendation}
            disabled={recommendationApplied}
            className={`w-full py-3 px-4 rounded-lg text-xs font-bold transition-all text-center z-10 flex justify-center items-center gap-2 shadow-xs cursor-pointer ${
              recommendationApplied
                ? "bg-[#2c694e] text-white"
                : "bg-[#a5d0b9] text-[#002114] hover:bg-[#c1ecd4] active:scale-95"
            }`}
          >
            {recommendationApplied ? (
              <>
                <span className="material-symbols-outlined text-[16px]">check_circle</span>
                <span>Recommendation Applied</span>
              </>
            ) : (
              <>
                <span>Apply Recommendation</span>
                <span className="material-symbols-outlined text-[16px]">auto_awesome</span>
              </>
            )}
          </button>
        </section>

        {/* Growth Timeline Card */}
        <section className="md:col-span-12 bg-white rounded-2xl p-6 shadow-soft border border-[#e8e8e5] flex flex-col gap-4">
          <div className="border-b border-[#f3f4f1] pb-3 mb-2">
            <h2 className="font-heading text-xl font-bold text-[#012d1d]">Growth Timeline</h2>
          </div>

          <div className="flex flex-col md:flex-row justify-between relative md:items-start gap-8 md:gap-4 px-2 md:px-6 pt-2">
            {/* Line connecting steps on desktop */}
            <div className="hidden md:block absolute top-10 left-16 right-16 h-1 bg-[#e8e8e5] z-0">
              <div className="h-full bg-[#2c694e] w-3/4 rounded-full"></div>
            </div>

            {plant.timeline.map((step, idx) => (
              <div
                key={idx}
                className={`relative z-10 flex md:flex-col items-center md:text-center gap-4 md:gap-2 flex-1 ${
                  !step.completed && !step.active ? "opacity-50" : ""
                }`}
              >
                {/* Active pulse effect */}
                {step.active && (
                  <div className="absolute md:top-0 md:left-1/2 md:-translate-x-1/2 w-12 h-12 bg-[#2c694e]/20 rounded-full animate-ping pointer-events-none"></div>
                )}

                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center shadow-md transition-transform shrink-0 ${
                    step.active
                      ? "bg-[#1b4332] text-white border-2 border-[#2c694e]"
                      : step.completed
                      ? "bg-[#2c694e] text-white"
                      : "bg-[#e8e8e5] text-[#717973]"
                  }`}
                >
                  <span className="material-symbols-outlined text-[20px]">{step.icon}</span>
                </div>

                <div>
                  <h3
                    className={`font-heading text-sm ${
                      step.active
                        ? "text-[#012d1d] font-bold"
                        : step.completed
                        ? "text-[#1a1c1a] font-semibold"
                        : "text-[#717973] font-medium"
                    }`}
                  >
                    {step.title}
                  </h3>
                  <p className="text-xs text-[#414844] max-w-[160px]">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
