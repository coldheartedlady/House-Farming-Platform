import React from "react";
import { AppView } from "../types";
import { APP_IMAGES } from "../data/initialData";

interface NavigationProps {
  currentView: AppView;
  onNavigate: (view: AppView) => void;
  onOpenOnboarding: () => void;
  completedTasksCount: number;
}

export const Navigation: React.FC<NavigationProps> = ({
  currentView,
  onNavigate,
  onOpenOnboarding,
}) => {
  // If we are on landing or onboarding, navigation shell is custom or suppressed
  if (currentView === "landing" || currentView === "onboarding") {
    return null;
  }

  return (
    <>
      {/* TopAppBar (Desktop) */}
      <header className="hidden md:flex items-center justify-between px-10 h-16 w-full fixed top-0 bg-[#f9faf6] z-50 border-b border-[#e2e3e0] shadow-sm">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => onNavigate("landing")}>
          <span
            className="material-symbols-outlined text-[#012d1d] font-bold text-[28px]"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            eco
          </span>
          <span className="font-heading text-[22px] font-bold text-[#012d1d] tracking-tight">
            VerdantAI
          </span>
          <span className="ml-2 text-xs font-semibold px-2 py-0.5 rounded-full bg-[#aeeecb] text-[#316e52]">
            HouseFarm
          </span>
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={() => onNavigate("diagnosis")}
            className="text-[#2c694e] hover:bg-[#aeeecb]/30 px-3.5 py-1.5 rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5"
          >
            <span className="material-symbols-outlined text-[18px]">add_a_photo</span>
            Plant Doctor
          </button>

          <button
            onClick={onOpenOnboarding}
            className="bg-[#1b4332] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-[#00452d] transition-all active:scale-95 duration-150 flex items-center gap-2 shadow-sm"
          >
            Start Growing
            <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
          </button>
        </div>
      </header>

      {/* NavigationDrawer (Desktop) */}
      <nav className="hidden md:flex flex-col h-screen fixed left-0 top-0 bg-[#f3f4f1] w-72 shadow-md pt-20 z-40 border-r border-[#e2e3e0]">
        <div className="px-6 py-6 flex flex-col gap-4 border-b border-[#e2e3e0]">
          <div className="flex items-center gap-3">
            <img
              alt="User Profile Avatar"
              className="w-14 h-14 rounded-full object-cover border-2 border-[#e8e8e5] shadow-sm"
              src={APP_IMAGES.avatarGrowerAlpha}
            />
            <div>
              <h3 className="font-heading text-[18px] font-semibold text-[#012d1d]">
                Grower Alpha
              </h3>
              <p className="text-xs text-[#414844]">Master Agronomist</p>
              <span className="inline-flex items-center gap-1 text-[11px] text-[#2c694e] font-medium mt-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#2c694e] animate-pulse"></span>
                Garden Active
              </span>
            </div>
          </div>
        </div>

        <ul className="flex flex-col gap-1.5 p-4 mt-2 flex-1 font-heading text-sm">
          <li>
            <button
              onClick={() => onNavigate("dashboard")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-full text-left transition-all duration-200 ${
                currentView === "dashboard"
                  ? "bg-[#aeeecb] text-[#316e52] font-semibold shadow-xs"
                  : "text-[#414844] hover:bg-[#e2e3e0]/60"
              }`}
            >
              <span
                className="material-symbols-outlined text-[20px]"
                style={currentView === "dashboard" ? { fontVariationSettings: "'FILL' 1" } : {}}
              >
                home
              </span>
              <span>Home</span>
            </button>
          </li>

          <li>
            <button
              onClick={() => onNavigate("garden")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-full text-left transition-all duration-200 ${
                currentView === "garden" || currentView === "plant-detail"
                  ? "bg-[#aeeecb] text-[#316e52] font-semibold shadow-xs"
                  : "text-[#414844] hover:bg-[#e2e3e0]/60"
              }`}
            >
              <span
                className="material-symbols-outlined text-[20px]"
                style={
                  currentView === "garden" || currentView === "plant-detail"
                    ? { fontVariationSettings: "'FILL' 1" }
                    : {}
                }
              >
                potted_plant
              </span>
              <span>Garden</span>
            </button>
          </li>

          <li>
            <button
              onClick={() => onNavigate("diagnosis")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-full text-left transition-all duration-200 ${
                currentView === "diagnosis"
                  ? "bg-[#aeeecb] text-[#316e52] font-semibold shadow-xs"
                  : "text-[#414844] hover:bg-[#e2e3e0]/60"
              }`}
            >
              <span
                className="material-symbols-outlined text-[20px]"
                style={currentView === "diagnosis" ? { fontVariationSettings: "'FILL' 1" } : {}}
              >
                biotech
              </span>
              <span>Diagnosis AI</span>
            </button>
          </li>

          <li>
            <button
              onClick={() => onNavigate("ai-chat")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-full text-left transition-all duration-200 ${
                currentView === "ai-chat"
                  ? "bg-[#aeeecb] text-[#316e52] font-semibold shadow-xs"
                  : "text-[#414844] hover:bg-[#e2e3e0]/60"
              }`}
            >
              <span
                className="material-symbols-outlined text-[20px]"
                style={currentView === "ai-chat" ? { fontVariationSettings: "'FILL' 1" } : {}}
              >
                psychology
              </span>
              <span>Ask Garden AI</span>
            </button>
          </li>
        </ul>

        {/* Bottom sidebar info */}
        <div className="p-4 border-t border-[#e2e3e0] bg-[#eeeeeb]/50">
          <div className="bg-[#ffffff] rounded-xl p-3 border border-[#e2e3e0] shadow-2xs">
            <div className="flex items-center justify-between text-xs mb-1 font-semibold text-[#012d1d]">
              <span>Sensors Online</span>
              <span className="text-[#2c694e]">4 / 4 Live</span>
            </div>
            <div className="w-full bg-[#e8e8e5] rounded-full h-1.5">
              <div className="bg-[#2c694e] h-1.5 rounded-full w-full"></div>
            </div>
            <p className="text-[11px] text-[#717973] mt-2">DLI 16 mol/m² • Zone B Balcony</p>
          </div>
        </div>
      </nav>

      {/* TopAppBar (Mobile) */}
      <header className="md:hidden fixed top-0 w-full z-50 bg-[#f9faf6]/95 backdrop-blur-md flex items-center justify-between px-4 h-16 shadow-sm border-b border-[#e2e3e0]">
        <div
          className="flex items-center gap-2 text-[#012d1d] cursor-pointer"
          onClick={() => onNavigate("landing")}
        >
          <span
            className="material-symbols-outlined text-2xl font-bold"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            eco
          </span>
          <span className="font-heading text-lg font-bold">VerdantAI</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => onNavigate("diagnosis")}
            className="text-xs bg-[#aeeecb]/60 text-[#316e52] px-2.5 py-1.5 rounded-lg font-semibold flex items-center gap-1"
          >
            <span className="material-symbols-outlined text-sm">photo_camera</span>
            Scan
          </button>
          <button
            onClick={onOpenOnboarding}
            className="bg-[#1b4332] text-white text-xs font-semibold px-3 py-1.5 rounded-lg hover:opacity-90 active:scale-95"
          >
            Setup
          </button>
        </div>
      </header>

      {/* BottomNavBar (Mobile) */}
      <nav
        aria-label="Bottom Navigation"
        className="md:hidden fixed bottom-0 left-0 w-full flex justify-around items-center px-2 py-2 pb-safe bg-[#f9faf6]/95 backdrop-blur-md z-50 rounded-t-xl border-t border-[#e2e3e0]"
        style={{ boxShadow: "0px -4px 20px rgba(27,67,50,0.06)" }}
      >
        <button
          onClick={() => onNavigate("dashboard")}
          className={`flex flex-col items-center justify-center py-1 px-3 rounded-2xl transition-all ${
            currentView === "dashboard"
              ? "bg-[#1b4332] text-white scale-100 shadow-xs"
              : "text-[#414844] scale-95"
          }`}
        >
          <span
            className="material-symbols-outlined text-[22px]"
            style={currentView === "dashboard" ? { fontVariationSettings: "'FILL' 1" } : {}}
          >
            home
          </span>
          <span className="text-[11px] font-medium mt-0.5">Home</span>
        </button>

        <button
          onClick={() => onNavigate("garden")}
          className={`flex flex-col items-center justify-center py-1 px-3 rounded-2xl transition-all ${
            currentView === "garden" || currentView === "plant-detail"
              ? "bg-[#1b4332] text-white scale-100 shadow-xs"
              : "text-[#414844] scale-95"
          }`}
        >
          <span
            className="material-symbols-outlined text-[22px]"
            style={
              currentView === "garden" || currentView === "plant-detail"
                ? { fontVariationSettings: "'FILL' 1" }
                : {}
            }
          >
            potted_plant
          </span>
          <span className="text-[11px] font-medium mt-0.5">Garden</span>
        </button>

        <button
          onClick={() => onNavigate("diagnosis")}
          className={`flex flex-col items-center justify-center py-1 px-3 rounded-2xl transition-all ${
            currentView === "diagnosis"
              ? "bg-[#1b4332] text-white scale-100 shadow-xs"
              : "text-[#414844] scale-95"
          }`}
        >
          <span
            className="material-symbols-outlined text-[22px]"
            style={currentView === "diagnosis" ? { fontVariationSettings: "'FILL' 1" } : {}}
          >
            biotech
          </span>
          <span className="text-[11px] font-medium mt-0.5">Diagnose</span>
        </button>

        <button
          onClick={() => onNavigate("ai-chat")}
          className={`flex flex-col items-center justify-center py-1 px-3 rounded-2xl transition-all ${
            currentView === "ai-chat"
              ? "bg-[#1b4332] text-white scale-100 shadow-xs"
              : "text-[#414844] scale-95"
          }`}
        >
          <span
            className="material-symbols-outlined text-[22px]"
            style={currentView === "ai-chat" ? { fontVariationSettings: "'FILL' 1" } : {}}
          >
            psychology
          </span>
          <span className="text-[11px] font-medium mt-0.5">AI</span>
        </button>

        <button
          onClick={onOpenOnboarding}
          className="flex flex-col items-center justify-center py-1 px-3 rounded-2xl transition-all text-[#414844] scale-95 hover:text-[#012d1d]"
        >
          <span className="material-symbols-outlined text-[22px]">settings</span>
          <span className="text-[11px] font-medium mt-0.5">Setup</span>
        </button>
      </nav>
    </>
  );
};
