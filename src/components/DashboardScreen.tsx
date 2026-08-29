import React, { useState } from "react";
import { Plant, GardenTask, GardenHealth, Microclimate } from "../types";

interface DashboardScreenProps {
  userName: string;
  plants: Plant[];
  tasks: GardenTask[];
  onToggleTask: (taskId: string) => void;
  onSelectPlant: (plantId: string) => void;
  onOpenNutrientPlan: () => void;
  onOpenAllTasks: () => void;
  onNavigateToGarden: () => void;
  health: GardenHealth;
  microclimate: Microclimate;
}

export const DashboardScreen: React.FC<DashboardScreenProps> = ({
  userName,
  plants,
  tasks,
  onToggleTask,
  onSelectPlant,
  onOpenNutrientPlan,
  onOpenAllTasks,
  onNavigateToGarden,
  health,
  microclimate,
}) => {
  const activeTasks = tasks.filter((t) => !t.completed);

  return (
    <div className="w-full max-w-[1440px] mx-auto px-4 md:px-10 pt-20 md:pt-24 pb-28 md:pb-12 flex flex-col gap-8">
      {/* Header Section */}
      <header className="flex flex-col gap-1 mt-2 md:mt-0">
        <h1 className="font-heading text-2xl md:text-4xl text-[#012d1d] font-bold flex items-center gap-2">
          Good morning, {userName}{" "}
          <span className="text-[28px] md:text-[36px] inline-block animate-bounce">🌱</span>
        </h1>
        <p className="text-sm md:text-base text-[#414844]">Here's what your garden needs today.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Tasks & Garden Health */}
        <div className="lg:col-span-8 flex flex-col gap-8">
          {/* Today's Tasks */}
          <section className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h2 className="font-heading text-xl font-bold text-[#012d1d]">Today's Tasks</h2>
              <button
                onClick={onOpenAllTasks}
                className="text-[#2c694e] font-heading text-xs font-semibold hover:underline cursor-pointer"
              >
                View All ({tasks.length})
              </button>
            </div>

            <div className="flex overflow-x-auto hide-scrollbar gap-4 pb-2 md:grid md:grid-cols-3 md:pb-0">
              {tasks.slice(0, 3).map((task) => (
                <div
                  key={task.id}
                  className={`bg-white rounded-xl p-4 card-shadow border border-[#e8e8e5] flex flex-col justify-between min-w-[240px] md:min-w-0 snap-center relative overflow-hidden group transition-all duration-300 ${
                    task.completed ? "opacity-60 bg-[#f3f4f1]" : "hover:border-[#1b4332]"
                  }`}
                >
                  <div className="absolute top-0 right-0 w-16 h-16 bg-[#c1ecd4] opacity-20 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-150 duration-500 pointer-events-none"></div>

                  <div className="flex items-center gap-3 z-10">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center shadow-xs shrink-0 ${
                        task.icon === "water_drop"
                          ? "bg-[#c1ecd4] text-[#012d1d]"
                          : task.icon === "search"
                          ? "bg-[#b1f0ce] text-[#002114]"
                          : "bg-[#b0f1cc] text-[#002113]"
                      }`}
                    >
                      <span
                        className="material-symbols-outlined text-[20px]"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        {task.icon}
                      </span>
                    </div>
                    <div>
                      <h4
                        className={`font-heading text-sm font-semibold text-[#012d1d] ${
                          task.completed ? "line-through text-[#717973]" : ""
                        }`}
                      >
                        {task.title}
                      </h4>
                      <p className="text-xs text-[#414844]">{task.due}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-5 z-10 pt-2 border-t border-[#f3f4f1]">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        task.priority === "High Priority"
                          ? "bg-[#d8f3dc] text-[#1b4332]"
                          : task.priority === "Routine"
                          ? "bg-[#e2e3e0] text-[#414844]"
                          : "bg-[#d8f3dc] text-[#1b4332]"
                      }`}
                    >
                      {task.priority}
                    </span>

                    <button
                      onClick={() => onToggleTask(task.id)}
                      className={`w-8 h-8 rounded-full border flex items-center justify-center transition-all cursor-pointer ${
                        task.completed
                          ? "bg-[#1b4332] border-[#1b4332] text-white"
                          : "border-[#c1c8c2] text-[#414844] hover:border-[#012d1d] hover:text-[#012d1d]"
                      }`}
                      title={task.completed ? "Mark as incomplete" : "Mark as completed"}
                    >
                      <span className="material-symbols-outlined text-[16px]">check</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Garden Health Score */}
          <section className="bg-white rounded-[24px] p-6 card-shadow border border-[#e8e8e5]">
            <div className="flex flex-col md:flex-row gap-8 items-center">
              <div className="flex-1 w-full text-center md:text-left">
                <h2 className="font-heading text-xl font-bold text-[#012d1d] mb-1">
                  Garden Health Score
                </h2>
                <p className="text-xs text-[#414844] mb-6">
                  Overall ecosystem vitality based on current sensor data and visual analysis.
                </p>

                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#316e52]"></div>
                    <div className="flex-1 flex justify-between items-center border-b border-[#f3f4f1] pb-1">
                      <span className="text-xs font-medium text-[#1a1c1a]">Water</span>
                      <span className="text-xs font-bold text-[#012d1d]">{health.water}%</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#74b392]"></div>
                    <div className="flex-1 flex justify-between items-center border-b border-[#f3f4f1] pb-1">
                      <span className="text-xs font-medium text-[#1a1c1a]">Nutrition</span>
                      <span className="text-xs font-bold text-[#012d1d]">{health.nutrition}%</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#a5d0b9]"></div>
                    <div className="flex-1 flex justify-between items-center border-b border-[#f3f4f1] pb-1">
                      <span className="text-xs font-medium text-[#1a1c1a]">Sunlight</span>
                      <span className="text-xs font-bold text-[#012d1d]">{health.sunlight}%</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#e2e3e0]"></div>
                    <div className="flex-1 flex justify-between items-center border-b border-[#f3f4f1] pb-1">
                      <span className="text-xs font-medium text-[#1a1c1a]">Pest Risk</span>
                      <span className="text-xs font-bold text-[#012d1d]">{health.pestRisk}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Circular Gauge */}
              <div className="w-[190px] h-[190px] relative flex-shrink-0 flex items-center justify-center">
                <svg className="w-full h-full drop-shadow-xs" viewBox="0 0 36 36">
                  <path
                    className="stroke-[#e8e8e5]"
                    fill="none"
                    strokeWidth="3.6"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                  <path
                    className="stroke-[#1b4332] transition-all duration-1000 ease-out"
                    fill="none"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    strokeDasharray={`${health.overallScore}, 100`}
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                  <text
                    x="18"
                    y="20.5"
                    className="fill-[#012d1d] text-center font-heading font-bold text-[8.5px]"
                    textAnchor="middle"
                  >
                    {health.overallScore}
                  </text>
                </svg>
                <div className="absolute bottom-2.5 w-full text-center">
                  <span className="bg-[#d8f3dc] text-[#012d1d] px-3 py-0.5 rounded-full text-[11px] font-bold inline-block shadow-2xs">
                    {health.status}
                  </span>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Right Column: AI Insights & Weather */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          {/* Microclimate Card */}
          <div className="bg-white rounded-xl p-6 card-shadow border border-[#e8e8e5] relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#b1f0ce] opacity-15 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none"></div>

            <div className="flex justify-between items-start mb-5">
              <div>
                <p className="font-heading text-xs text-[#414844] uppercase tracking-wider mb-1 font-semibold">
                  Local Microclimate
                </p>
                <h3 className="font-heading text-3xl font-bold text-[#012d1d]">
                  {microclimate.temperature}°C
                </h3>
                <p className="text-xs text-[#414844] mt-0.5">
                  Humidity: {microclimate.humidity}% • {microclimate.condition}
                </p>
              </div>

              <span
                className="material-symbols-outlined text-[38px] text-[#2c694e]"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                {microclimate.icon}
              </span>
            </div>

            <div className="bg-[#f9faf6] rounded-lg p-3.5 border border-[#e2e3e0] flex items-start gap-3">
              <span className="material-symbols-outlined text-[#00452d] text-lg mt-0.5 shrink-0">
                smart_toy
              </span>
              <p className="text-xs text-[#1a1c1a] leading-relaxed">
                <strong>AI Note:</strong> {microclimate.aiNote}
              </p>
            </div>
          </div>

          {/* AI Daily Insight */}
          <div className="bg-[#1b4332] text-white rounded-[24px] p-6 shadow-md relative overflow-hidden">
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white opacity-10 rounded-full blur-2xl pointer-events-none"></div>

            <div className="flex items-center gap-2 mb-3">
              <span
                className="material-symbols-outlined text-[#c1ecd4] text-xl"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                auto_awesome
              </span>
              <h3 className="font-heading text-lg font-bold text-[#c1ecd4]">Daily Insight</h3>
            </div>

            <p className="text-xs md:text-sm text-[#f9faf6] mb-6 leading-relaxed">
              Your chilli plants are entering the flowering stage. Consider adjusting light duration
              and introducing phosphorus-rich nutrients to maximize yield.
            </p>

            <button
              onClick={onOpenNutrientPlan}
              className="bg-[#c1ecd4] text-[#002114] px-4 py-2.5 rounded-lg text-xs font-bold hover:bg-[#b1f0ce] transition-colors w-full flex justify-center items-center gap-2 cursor-pointer shadow-xs active:scale-95"
            >
              <span>View Nutrient Plan</span>
              <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </button>
          </div>

          {/* Quick Active Crop Snapshot */}
          <div className="bg-white rounded-xl p-5 card-shadow border border-[#e8e8e5]">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-heading text-sm font-bold text-[#012d1d]">Active Crop Subjects</h3>
              <button
                onClick={onNavigateToGarden}
                className="text-xs text-[#2c694e] font-semibold hover:underline"
              >
                Open Garden →
              </button>
            </div>

            <div className="space-y-2.5">
              {plants.map((plant) => (
                <div
                  key={plant.id}
                  onClick={() => onSelectPlant(plant.id)}
                  className="flex items-center justify-between p-2.5 rounded-lg hover:bg-[#f9faf6] cursor-pointer transition-colors border border-transparent hover:border-[#e2e3e0]"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={plant.imageUrl}
                      alt={plant.name}
                      className="w-10 h-10 rounded-lg object-cover bg-[#e8e8e5]"
                    />
                    <div>
                      <p className="text-xs font-bold text-[#1a1c1a]">{plant.name}</p>
                      <p className="text-[11px] text-[#717973]">
                        {plant.stage} • {plant.location}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-bold text-[#2c694e]">{plant.healthIndex}%</span>
                    <p className="text-[10px] text-[#414844]">{plant.moistureStatus}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
