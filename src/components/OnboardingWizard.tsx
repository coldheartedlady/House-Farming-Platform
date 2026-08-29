import React, { useState } from "react";
import { OnboardingData } from "../types";
import confetti from "canvas-confetti";

interface OnboardingWizardProps {
  onComplete: (data: OnboardingData) => void;
  onCancel: () => void;
}

export const OnboardingWizard: React.FC<OnboardingWizardProps> = ({
  onComplete,
  onCancel,
}) => {
  const [step, setStep] = useState<number>(1);
  const totalSteps = 6;

  const [formData, setFormData] = useState<OnboardingData>({
    location: "balcony",
    sunlight: "partial",
    systemType: "soil_pots",
    crops: ["Thai Dragon Chilli", "Roma Tomato"],
    experience: "intermediate",
    gardenName: "Alex's Balcony Oasis",
    climateCity: "San Francisco, CA (Mild Coastal)",
  });

  const availableCrops = [
    { name: "Thai Dragon Chilli", emoji: "🌶️", category: "Peppers" },
    { name: "Roma Tomato", emoji: "🍅", category: "Fruiting" },
    { name: "Sweet Genovese Basil", emoji: "🌿", category: "Herbs" },
    { name: "Baby Spinach", emoji: "🥬", category: "Leafy Greens" },
    { name: "Wild Strawberries", emoji: "🍓", category: "Berries" },
    { name: "Bell Peppers", emoji: "🫑", category: "Peppers" },
  ];

  const handleNext = () => {
    if (step < totalSteps) {
      setStep((prev) => prev + 1);
    } else {
      confetti({
        particleCount: 120,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#1b4332", "#2c694e", "#aeeecb", "#c1ecd4"],
      });
      onComplete(formData);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep((prev) => prev - 1);
    } else {
      onCancel();
    }
  };

  const toggleCrop = (cropName: string) => {
    setFormData((prev) => ({
      ...prev,
      crops: prev.crops.includes(cropName)
        ? prev.crops.filter((c) => c !== cropName)
        : [...prev.crops, cropName],
    }));
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#f9faf6] flex flex-col overflow-y-auto">
      {/* Top Wizard Bar */}
      <div className="w-full max-w-4xl mx-auto px-6 py-6 flex items-center justify-between">
        <button
          onClick={handleBack}
          className="flex items-center gap-1.5 text-[#414844] hover:text-[#012d1d] text-sm font-semibold cursor-pointer"
        >
          <span className="material-symbols-outlined text-lg">arrow_back</span>
          <span>{step === 1 ? "Exit Setup" : "Back"}</span>
        </button>

        <div className="flex items-center gap-3">
          <span className="text-xs font-bold text-[#012d1d]">
            Step {step} of {totalSteps}
          </span>
          <div className="w-32 h-2 bg-[#e8e8e5] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#1b4332] rounded-full transition-all duration-300"
              style={{ width: `${(step / totalSteps) * 100}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Main Form Content */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 md:px-8 py-6 max-w-3xl mx-auto w-full">
        {/* Step 1: Location (Exact Screen 4) */}
        {step === 1 && (
          <div className="w-full space-y-6">
            <div className="text-center md:text-left">
              <span className="text-xs font-bold text-[#2c694e] uppercase tracking-wider">
                Space Calibration
              </span>
              <h1 className="font-heading text-3xl md:text-4xl font-bold text-[#012d1d] mt-1 mb-2">
                Where will you be growing?
              </h1>
              <p className="text-sm text-[#414844]">
                Choose your primary setup location to help us calibrate sunlight and temperature
                expectations.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  id: "balcony",
                  title: "Balcony",
                  desc: "Outdoor space with partial to full direct sunlight.",
                  icon: "balcony",
                },
                {
                  id: "terrace",
                  title: "Terrace / Rooftop",
                  desc: "Open elevated space with maximum solar exposure.",
                  icon: "deck",
                },
                {
                  id: "indoor",
                  title: "Indoor / Grow Light",
                  desc: "Controlled environment using LED grow fixtures.",
                  icon: "light_mode",
                },
                {
                  id: "garden",
                  title: "Backyard / Soil Plot",
                  desc: "Ground-level garden bed or raised wooden boxes.",
                  icon: "yard",
                },
              ].map((loc) => {
                const isSelected = formData.location === loc.id;
                return (
                  <div
                    key={loc.id}
                    onClick={() =>
                      setFormData((prev) => ({
                        ...prev,
                        location: loc.id as OnboardingData["location"],
                      }))
                    }
                    className={`p-5 rounded-2xl border-2 transition-all cursor-pointer relative flex flex-col justify-between h-36 ${
                      isSelected
                        ? "border-[#1b4332] bg-[#aeeecb]/20 shadow-sm"
                        : "border-[#e2e3e0] bg-white hover:border-[#c1c8c2]"
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                          isSelected ? "bg-[#1b4332] text-white" : "bg-[#f3f4f1] text-[#414844]"
                        }`}
                      >
                        <span className="material-symbols-outlined text-2xl">{loc.icon}</span>
                      </div>
                      {isSelected && (
                        <div className="w-6 h-6 rounded-full bg-[#1b4332] text-white flex items-center justify-center">
                          <span className="material-symbols-outlined text-sm">check</span>
                        </div>
                      )}
                    </div>
                    <div>
                      <h3 className="font-heading text-base font-bold text-[#012d1d]">{loc.title}</h3>
                      <p className="text-xs text-[#414844] mt-0.5">{loc.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Step 2: Sunlight */}
        {step === 2 && (
          <div className="w-full space-y-6">
            <div>
              <span className="text-xs font-bold text-[#2c694e] uppercase tracking-wider">
                Photobiology
              </span>
              <h1 className="font-heading text-3xl font-bold text-[#012d1d] mt-1 mb-2">
                How much sunlight does your spot get?
              </h1>
              <p className="text-sm text-[#414844]">
                This dictates the Daily Light Integral (DLI) target for your crop varieties.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  id: "full",
                  title: "Direct Full Sun (6+ hrs)",
                  desc: "Ideal for fruiting vegetables like tomatoes and chillies.",
                  icon: "wb_sunny",
                },
                {
                  id: "partial",
                  title: "Partial Sun (3–6 hrs)",
                  desc: "Great for leafy greens, herbs, and semi-shade fruiting plants.",
                  icon: "partly_cloudy_day",
                },
                {
                  id: "low",
                  title: "Filtered / Indirect Light",
                  desc: "Best for microgreens, shade-tolerant brassicas, and mint.",
                  icon: "cloud",
                },
                {
                  id: "growlight",
                  title: "Full Spectrum LED (12–16 hrs)",
                  desc: "Artificially tuned photon output with zero dependence on weather.",
                  icon: "tungsten",
                },
              ].map((sun) => {
                const isSelected = formData.sunlight === sun.id;
                return (
                  <div
                    key={sun.id}
                    onClick={() =>
                      setFormData((prev) => ({
                        ...prev,
                        sunlight: sun.id as OnboardingData["sunlight"],
                      }))
                    }
                    className={`p-5 rounded-2xl border-2 transition-all cursor-pointer flex flex-col justify-between h-36 ${
                      isSelected
                        ? "border-[#1b4332] bg-[#aeeecb]/20 shadow-sm"
                        : "border-[#e2e3e0] bg-white hover:border-[#c1c8c2]"
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                          isSelected ? "bg-[#1b4332] text-white" : "bg-[#f3f4f1] text-[#414844]"
                        }`}
                      >
                        <span className="material-symbols-outlined text-2xl">{sun.icon}</span>
                      </div>
                      {isSelected && (
                        <div className="w-6 h-6 rounded-full bg-[#1b4332] text-white flex items-center justify-center">
                          <span className="material-symbols-outlined text-sm">check</span>
                        </div>
                      )}
                    </div>
                    <div>
                      <h3 className="font-heading text-base font-bold text-[#012d1d]">{sun.title}</h3>
                      <p className="text-xs text-[#414844] mt-0.5">{sun.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Step 3: System Type */}
        {step === 3 && (
          <div className="w-full space-y-6">
            <div>
              <span className="text-xs font-bold text-[#2c694e] uppercase tracking-wider">
                Agronomic Medium
              </span>
              <h1 className="font-heading text-3xl font-bold text-[#012d1d] mt-1 mb-2">
                What system are you using?
              </h1>
              <p className="text-sm text-[#414844]">
                We optimize fertigation and moisture formulas according to your medium.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  id: "soil_pots",
                  title: "Soil Pots & Planters",
                  desc: "Traditional potting soil, coco coir, or fabric grow bags.",
                  icon: "potted_plant",
                },
                {
                  id: "hydroponic",
                  title: "Hydroponic (NFT / DWC)",
                  desc: "Nutrient water solution in channels or deep water bubble buckets.",
                  icon: "waves",
                },
                {
                  id: "raised_beds",
                  title: "Raised Garden Beds",
                  desc: "Large volume living soil with organic composting.",
                  icon: "fence",
                },
                {
                  id: "aeroponic",
                  title: "Vertical Aeroponic Tower",
                  desc: "Misting roots in vertical cylinders for ultra-compact yields.",
                  icon: "format_line_spacing",
                },
              ].map((sys) => {
                const isSelected = formData.systemType === sys.id;
                return (
                  <div
                    key={sys.id}
                    onClick={() =>
                      setFormData((prev) => ({
                        ...prev,
                        systemType: sys.id as OnboardingData["systemType"],
                      }))
                    }
                    className={`p-5 rounded-2xl border-2 transition-all cursor-pointer flex flex-col justify-between h-36 ${
                      isSelected
                        ? "border-[#1b4332] bg-[#aeeecb]/20 shadow-sm"
                        : "border-[#e2e3e0] bg-white hover:border-[#c1c8c2]"
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                          isSelected ? "bg-[#1b4332] text-white" : "bg-[#f3f4f1] text-[#414844]"
                        }`}
                      >
                        <span className="material-symbols-outlined text-2xl">{sys.icon}</span>
                      </div>
                      {isSelected && (
                        <div className="w-6 h-6 rounded-full bg-[#1b4332] text-white flex items-center justify-center">
                          <span className="material-symbols-outlined text-sm">check</span>
                        </div>
                      )}
                    </div>
                    <div>
                      <h3 className="font-heading text-base font-bold text-[#012d1d]">{sys.title}</h3>
                      <p className="text-xs text-[#414844] mt-0.5">{sys.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Step 4: Crop Selection */}
        {step === 4 && (
          <div className="w-full space-y-6">
            <div>
              <span className="text-xs font-bold text-[#2c694e] uppercase tracking-wider">
                Crop Selection
              </span>
              <h1 className="font-heading text-3xl font-bold text-[#012d1d] mt-1 mb-2">
                What do you want to harvest?
              </h1>
              <p className="text-sm text-[#414844]">Select all crops you intend to grow in this setup.</p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {availableCrops.map((crop) => {
                const isSelected = formData.crops.includes(crop.name);
                return (
                  <div
                    key={crop.name}
                    onClick={() => toggleCrop(crop.name)}
                    className={`p-4 rounded-xl border-2 transition-all cursor-pointer flex flex-col items-center text-center gap-2 ${
                      isSelected
                        ? "border-[#1b4332] bg-[#aeeecb]/20 shadow-xs"
                        : "border-[#e2e3e0] bg-white hover:border-[#c1c8c2]"
                    }`}
                  >
                    <span className="text-3xl">{crop.emoji}</span>
                    <div>
                      <h4 className="font-heading text-xs font-bold text-[#012d1d]">{crop.name}</h4>
                      <span className="text-[10px] text-[#717973]">{crop.category}</span>
                    </div>
                    {isSelected && (
                      <span className="text-[10px] font-bold text-[#2c694e] bg-[#aeeecb] px-2 py-0.5 rounded-full">
                        Selected
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Step 5: Experience */}
        {step === 5 && (
          <div className="w-full space-y-6">
            <div>
              <span className="text-xs font-bold text-[#2c694e] uppercase tracking-wider">
                Experience Level
              </span>
              <h1 className="font-heading text-3xl font-bold text-[#012d1d] mt-1 mb-2">
                How familiar are you with gardening?
              </h1>
              <p className="text-sm text-[#414844]">
                This tailors the frequency and depth of AI guidance and sensor notifications.
              </p>
            </div>

            <div className="space-y-3">
              {[
                {
                  id: "beginner",
                  title: "Beginner Grower",
                  desc: "I want step-by-step guidance, timely reminders, and simplified explanation.",
                },
                {
                  id: "intermediate",
                  title: "Intermediate Hobbyist",
                  desc: "I know basic watering and potting; looking to optimize yield and diagnose pests.",
                },
                {
                  id: "expert",
                  title: "Master Agronomist",
                  desc: "Give me raw DLI, EC/PPM telemetry, custom NPK ratios, and full data control.",
                },
              ].map((exp) => {
                const isSelected = formData.experience === exp.id;
                return (
                  <div
                    key={exp.id}
                    onClick={() =>
                      setFormData((prev) => ({
                        ...prev,
                        experience: exp.id as OnboardingData["experience"],
                      }))
                    }
                    className={`p-4 rounded-xl border-2 transition-all cursor-pointer flex items-center justify-between ${
                      isSelected
                        ? "border-[#1b4332] bg-[#aeeecb]/20 shadow-xs"
                        : "border-[#e2e3e0] bg-white hover:border-[#c1c8c2]"
                    }`}
                  >
                    <div>
                      <h4 className="font-heading text-sm font-bold text-[#012d1d]">{exp.title}</h4>
                      <p className="text-xs text-[#414844] mt-0.5">{exp.desc}</p>
                    </div>
                    {isSelected && (
                      <div className="w-6 h-6 rounded-full bg-[#1b4332] text-white flex items-center justify-center shrink-0 ml-3">
                        <span className="material-symbols-outlined text-sm">check</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Step 6: Finalize */}
        {step === 6 && (
          <div className="w-full space-y-6">
            <div>
              <span className="text-xs font-bold text-[#2c694e] uppercase tracking-wider">
                Farm Calibration
              </span>
              <h1 className="font-heading text-3xl font-bold text-[#012d1d] mt-1 mb-2">
                Name your smart garden
              </h1>
              <p className="text-sm text-[#414844]">
                Almost ready! Give your farming zone a memorable identity.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-[#e2e3e0] space-y-4 shadow-sm">
              <div>
                <label className="block text-xs font-bold text-[#012d1d] mb-1">
                  Garden Zone Name:
                </label>
                <input
                  type="text"
                  value={formData.gardenName}
                  onChange={(e) => setFormData((prev) => ({ ...prev, gardenName: e.target.value }))}
                  className="w-full p-3 bg-[#f9faf6] border border-[#e2e3e0] rounded-xl text-sm font-semibold text-[#1a1c1a] focus:ring-2 focus:ring-[#1b4332]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#012d1d] mb-1">
                  City / Climate Zone:
                </label>
                <input
                  type="text"
                  value={formData.climateCity}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, climateCity: e.target.value }))
                  }
                  className="w-full p-3 bg-[#f9faf6] border border-[#e2e3e0] rounded-xl text-sm text-[#1a1c1a] focus:ring-2 focus:ring-[#1b4332]"
                />
              </div>

              <div className="p-3.5 bg-[#aeeecb]/30 rounded-xl border border-[#aeeecb] text-xs text-[#012d1d] space-y-1">
                <p className="font-bold flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm text-[#2c694e]">
                    auto_awesome
                  </span>
                  VerdantAI Configuration Summary
                </p>
                <p>
                  Location: <span className="font-semibold capitalize">{formData.location}</span> •
                  System: <span className="font-semibold">{formData.systemType}</span>
                </p>
                <p>
                  Selected Crops:{" "}
                  <span className="font-semibold">{formData.crops.join(", ") || "None"}</span>
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Wizard Footer Controls */}
        <div className="w-full flex items-center justify-between mt-8 pt-4 border-t border-[#e2e3e0]">
          <button
            onClick={handleBack}
            className="px-5 py-2.5 rounded-lg text-xs font-semibold text-[#414844] hover:bg-[#e2e3e0] transition-colors cursor-pointer"
          >
            {step === 1 ? "Cancel" : "Back"}
          </button>

          <button
            onClick={handleNext}
            className="bg-[#1b4332] text-white px-8 py-3 rounded-lg text-xs font-bold hover:bg-[#00452d] active:scale-95 transition-all shadow-md flex items-center gap-2 cursor-pointer"
          >
            <span>{step === totalSteps ? "Generate AI Garden Plan" : "Continue"}</span>
            <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </button>
        </div>
      </main>
    </div>
  );
};
