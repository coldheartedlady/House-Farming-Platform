import React, { useState } from "react";
import { Plant } from "../types";

interface GardenScreenProps {
  plants: Plant[];
  onSelectPlant: (plantId: string) => void;
  onOpenAddPlant: () => void;
}

export const GardenScreen: React.FC<GardenScreenProps> = ({
  plants,
  onSelectPlant,
  onOpenAddPlant,
}) => {
  const [filterStage, setFilterStage] = useState<string>("all");

  const filteredPlants = plants.filter((plant) => {
    if (filterStage === "all") return true;
    if (filterStage === "flowering") return plant.stage === "Flowering";
    if (filterStage === "vegetative") return plant.stage === "Vegetative";
    if (filterStage === "attention") return plant.moistureStatus === "Low" || plant.healthIndex < 90;
    return true;
  });

  return (
    <div className="w-full max-w-[1440px] mx-auto px-4 md:px-10 pt-20 md:pt-24 pb-32 md:pb-16 flex flex-col">
      {/* Header Section */}
      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-8">
        <div>
          <h1 className="font-heading text-3xl md:text-4xl text-[#012d1d] font-bold">
            My Garden
          </h1>
          <p className="text-sm md:text-base text-[#414844] mt-1">
            Overview of active plant subjects and biometrics.
          </p>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          {/* Quick filter pills */}
          <div className="flex gap-1.5 overflow-x-auto hide-scrollbar pb-1 sm:pb-0">
            <button
              onClick={() => setFilterStage("all")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer shrink-0 ${
                filterStage === "all"
                  ? "bg-[#1b4332] text-white"
                  : "bg-white text-[#414844] border border-[#e2e3e0] hover:bg-[#f3f4f1]"
              }`}
            >
              All Plants ({plants.length})
            </button>
            <button
              onClick={() => setFilterStage("flowering")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer shrink-0 ${
                filterStage === "flowering"
                  ? "bg-[#1b4332] text-white"
                  : "bg-white text-[#414844] border border-[#e2e3e0] hover:bg-[#f3f4f1]"
              }`}
            >
              Flowering
            </button>
            <button
              onClick={() => setFilterStage("vegetative")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer shrink-0 ${
                filterStage === "vegetative"
                  ? "bg-[#1b4332] text-white"
                  : "bg-white text-[#414844] border border-[#e2e3e0] hover:bg-[#f3f4f1]"
              }`}
            >
              Vegetative
            </button>
            <button
              onClick={() => setFilterStage("attention")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer shrink-0 ${
                filterStage === "attention"
                  ? "bg-[#ba1a1a] text-white"
                  : "bg-white text-[#414844] border border-[#e2e3e0] hover:bg-[#f3f4f1]"
              }`}
            >
              Needs Attention
            </button>
          </div>

          <button
            onClick={onOpenAddPlant}
            className="hidden sm:flex items-center gap-2 px-4 py-2 bg-[#1b4332] text-white text-xs font-bold rounded-lg hover:bg-[#00452d] transition-all shadow-xs shrink-0 cursor-pointer active:scale-95"
          >
            <span className="material-symbols-outlined text-sm">add</span>
            <span>Add Plant</span>
          </button>
        </div>
      </header>

      {/* Bento Grid for Plants */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPlants.map((plant) => (
          <article
            key={plant.id}
            onClick={() => onSelectPlant(plant.id)}
            className="bg-white rounded-xl p-4 card-shadow border border-[#e8e8e5] flex flex-col group hover:shadow-lg hover:border-[#1b4332]/30 transition-all duration-300 cursor-pointer"
          >
            {/* Image Container */}
            <div className="relative w-full h-48 rounded-lg overflow-hidden mb-4 bg-[#e8e8e5]">
              <img
                src={plant.imageUrl}
                alt={plant.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div
                className={`absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1 shadow-xs ${
                  plant.stage === "Flowering"
                    ? "bg-[#e8e8e5] text-[#1a1c1a]"
                    : "bg-[#aeeecb] text-[#316e52]"
                }`}
              >
                <span className="material-symbols-outlined text-[14px]">
                  {plant.stage === "Flowering" ? "local_florist" : "eco"}
                </span>
                <span>{plant.stage}</span>
              </div>

              {plant.moistureStatus === "Low" && (
                <div className="absolute top-3 right-3 bg-[#ffdad6] text-[#93000a] px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 shadow-2xs">
                  <span className="material-symbols-outlined text-xs">water_drop</span>
                  Needs Water
                </div>
              )}
            </div>

            {/* Plant Identity */}
            <div className="flex justify-between items-start mb-3">
              <h2 className="font-heading text-lg font-bold text-[#1a1c1a] flex items-center gap-2 group-hover:text-[#2c694e] transition-colors">
                <span>{plant.name.includes("Tomato") ? "🍅" : "🌶️"}</span>
                <span>{plant.name}</span>
              </h2>
              <span className="text-xs text-[#414844] font-medium bg-[#f3f4f1] px-2 py-0.5 rounded-md">
                {plant.batchId}
              </span>
            </div>

            {/* Health & Metrics */}
            <div className="space-y-4 flex-1">
              <div>
                <div className="flex justify-between text-xs mb-1 text-[#414844] font-medium">
                  <span>Health Index</span>
                  <span className="text-[#2c694e] font-bold">{plant.healthIndex}%</span>
                </div>
                <div className="w-full h-1.5 bg-[#e8e8e5] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#2c694e] rounded-full transition-all duration-700"
                    style={{ width: `${plant.healthIndex}%` }}
                  ></div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="bg-[#f9faf6] p-2.5 rounded-lg border border-[#e2e3e0] flex items-center gap-2.5">
                  <span
                    className={`material-symbols-outlined text-[20px] ${
                      plant.moistureStatus === "Optimal" ? "text-[#0284c7]" : "text-[#717973]"
                    }`}
                    style={plant.moistureStatus === "Optimal" ? { fontVariationSettings: "'FILL' 1" } : {}}
                  >
                    water_drop
                  </span>
                  <div>
                    <p className="text-[11px] text-[#414844] font-medium">Moisture</p>
                    <p className="text-xs font-semibold text-[#1a1c1a]">{plant.moisture}</p>
                  </div>
                </div>

                <div className="bg-[#f9faf6] p-2.5 rounded-lg border border-[#e2e3e0] flex items-center gap-2.5">
                  <span
                    className="material-symbols-outlined text-[20px] text-[#2c694e]"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    light_mode
                  </span>
                  <div>
                    <p className="text-[11px] text-[#414844] font-medium">DLI</p>
                    <p className="text-xs font-semibold text-[#1a1c1a]">{plant.dli}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Row */}
            <div className="mt-4 pt-3 border-t border-[#f3f4f1] flex justify-between items-center">
              <div className="flex flex-col">
                <span className="text-[11px] text-[#414844]">Est. Harvest</span>
                <span className="text-xs font-bold text-[#1a1c1a]">{plant.expectedHarvestDate}</span>
              </div>
              <button
                className="text-[#012d1d] group-hover:bg-[#aeeecb] p-1.5 rounded-full transition-colors"
                title="View plant details"
              >
                <span className="material-symbols-outlined text-lg">chevron_right</span>
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* Floating Action Button (Mobile Only) */}
      <button
        onClick={onOpenAddPlant}
        className="sm:hidden fixed bottom-20 right-4 bg-[#1b4332] text-white w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg hover:opacity-90 active:scale-95 transition-all z-40 cursor-pointer"
        title="Add Plant"
      >
        <span className="material-symbols-outlined text-2xl">add</span>
      </button>
    </div>
  );
};
