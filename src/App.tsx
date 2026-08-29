import React, { useState, useEffect } from "react";
import { AppView, Plant, GardenTask, DiagnosticResult, GardenHealth, Microclimate, OnboardingData } from "./types";
import { INITIAL_PLANTS, INITIAL_TASKS, INITIAL_GARDEN_HEALTH, INITIAL_MICROCLIMATE } from "./data/initialData";
import { Navigation } from "./components/Navigation";
import { LandingPage } from "./components/LandingPage";
import { DashboardScreen } from "./components/DashboardScreen";
import { GardenScreen } from "./components/GardenScreen";
import { PlantDetailScreen } from "./components/PlantDetailScreen";
import { AskGardenAIScreen } from "./components/AskGardenAIScreen";
import { PlantDiagnosisScreen } from "./components/PlantDiagnosisScreen";
import { OnboardingWizard } from "./components/OnboardingWizard";
import { NutrientPlanModal } from "./components/NutrientPlanModal";
import { TaskModal } from "./components/TaskModal";
import { AddPlantModal } from "./components/AddPlantModal";

export default function App() {
  // App navigation state
  const [currentView, setCurrentView] = useState<AppView>("landing");
  const [selectedPlantId, setSelectedPlantId] = useState<string>("plant-1");

  // Core Data state with local persistence
  const [userName, setUserName] = useState<string>("Alex");
  const [gardenName, setGardenName] = useState<string>("Balcony Farm A");
  const [plants, setPlants] = useState<Plant[]>(() => {
    const saved = localStorage.getItem("housefarm_plants");
    return saved ? JSON.parse(saved) : INITIAL_PLANTS;
  });
  const [tasks, setTasks] = useState<GardenTask[]>(() => {
    const saved = localStorage.getItem("housefarm_tasks");
    return saved ? JSON.parse(saved) : INITIAL_TASKS;
  });
  const [gardenHealth, setGardenHealth] = useState<GardenHealth>(INITIAL_GARDEN_HEALTH);
  const [microclimate, setMicroclimate] = useState<Microclimate>(INITIAL_MICROCLIMATE);

  // Modals state
  const [isNutrientModalOpen, setIsNutrientModalOpen] = useState<boolean>(false);
  const [isTaskModalOpen, setIsTaskModalOpen] = useState<boolean>(false);
  const [isAddPlantModalOpen, setIsAddPlantModalOpen] = useState<boolean>(false);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("housefarm_plants", JSON.stringify(plants));
  }, [plants]);

  useEffect(() => {
    localStorage.setItem("housefarm_tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Handlers
  const handleToggleTask = (taskId: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, completed: !t.completed } : t))
    );
  };

  const handleAddTask = (newTask: Omit<GardenTask, "id" | "completed">) => {
    const task: GardenTask = {
      ...newTask,
      id: `task-${Date.now()}`,
      completed: false,
    };
    setTasks((prev) => [task, ...prev]);
  };

  const handleAddPlant = (newPlant: Plant) => {
    setPlants((prev) => [...prev, newPlant]);
    setSelectedPlantId(newPlant.id);
  };

  const handleSelectPlant = (plantId: string) => {
    setSelectedPlantId(plantId);
    setCurrentView("plant-detail");
  };

  const handleOnboardingComplete = (data: OnboardingData) => {
    if (data.gardenName) setGardenName(data.gardenName);
    setCurrentView("dashboard");
  };

  const selectedPlant = plants.find((p) => p.id === selectedPlantId) || plants[0];

  return (
    <div className="min-h-screen bg-[#f9faf6] text-[#1a1c1a] font-sans antialiased flex flex-col selection:bg-[#aeeecb] selection:text-[#316e52]">
      {/* Navigation Layout */}
      <Navigation
        currentView={currentView}
        onNavigate={(view) => setCurrentView(view)}
        onOpenOnboarding={() => setCurrentView("onboarding")}
        completedTasksCount={tasks.filter((t) => t.completed).length}
      />

      {/* Main Content Area */}
      <main
        className={`flex-1 flex flex-col transition-all duration-300 ${
          currentView !== "landing" && currentView !== "onboarding" ? "md:pl-72" : ""
        }`}
      >
        {/* Screen 1: Landing Page */}
        {currentView === "landing" && (
          <LandingPage
            onStartGrowing={() => setCurrentView("onboarding")}
            onExploreDashboard={() => setCurrentView("dashboard")}
            onOpenDiagnosis={() => setCurrentView("diagnosis")}
            onOpenAIChat={() => setCurrentView("ai-chat")}
          />
        )}

        {/* Screen 2: Dashboard */}
        {currentView === "dashboard" && (
          <DashboardScreen
            userName={userName}
            plants={plants}
            tasks={tasks}
            health={gardenHealth}
            microclimate={microclimate}
            onToggleTask={handleToggleTask}
            onSelectPlant={handleSelectPlant}
            onOpenNutrientPlan={() => setIsNutrientModalOpen(true)}
            onOpenAllTasks={() => setIsTaskModalOpen(true)}
            onNavigateToGarden={() => setCurrentView("garden")}
          />
        )}

        {/* Screen 5: My Garden Overview */}
        {currentView === "garden" && (
          <GardenScreen
            plants={plants}
            onSelectPlant={handleSelectPlant}
            onOpenAddPlant={() => setIsAddPlantModalOpen(true)}
          />
        )}

        {/* Screen 6: Plant Detail View */}
        {currentView === "plant-detail" && selectedPlant && (
          <PlantDetailScreen
            plant={selectedPlant}
            onBack={() => setCurrentView("garden")}
            onDiagnoseThisPlant={() => setCurrentView("diagnosis")}
            onAskAIAboutPlant={() => setCurrentView("ai-chat")}
          />
        )}

        {/* Screen 3: Ask Garden AI Chat */}
        {currentView === "ai-chat" && (
          <AskGardenAIScreen
            plants={plants}
            onOpenDiagnosis={() => setCurrentView("diagnosis")}
          />
        )}

        {/* Screen 7: Plant Diagnosis AI */}
        {currentView === "diagnosis" && (
          <PlantDiagnosisScreen
            plants={plants}
            onAskAIAboutReport={() => setCurrentView("ai-chat")}
          />
        )}

        {/* Screen 4: Onboarding Wizard */}
        {currentView === "onboarding" && (
          <OnboardingWizard
            onComplete={handleOnboardingComplete}
            onCancel={() => setCurrentView("landing")}
          />
        )}
      </main>

      {/* Global Interactive Modals */}
      <NutrientPlanModal
        isOpen={isNutrientModalOpen}
        onClose={() => setIsNutrientModalOpen(false)}
      />

      <TaskModal
        isOpen={isTaskModalOpen}
        onClose={() => setIsTaskModalOpen(false)}
        tasks={tasks}
        plants={plants}
        onToggleTask={handleToggleTask}
        onAddTask={handleAddTask}
      />

      <AddPlantModal
        isOpen={isAddPlantModalOpen}
        onClose={() => setIsAddPlantModalOpen(false)}
        onAddPlant={handleAddPlant}
      />
    </div>
  );
}
