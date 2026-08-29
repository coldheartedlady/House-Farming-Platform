import React, { useState } from "react";
import { GardenTask, Plant } from "../types";

interface TaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  tasks: GardenTask[];
  onToggleTask: (taskId: string) => void;
  onAddTask: (task: Omit<GardenTask, "id" | "completed">) => void;
  plants: Plant[];
}

export const TaskModal: React.FC<TaskModalProps> = ({
  isOpen,
  onClose,
  tasks,
  onToggleTask,
  onAddTask,
  plants,
}) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newDue, setNewDue] = useState("Today, 4:00 PM");
  const [newPriority, setNewPriority] = useState<GardenTask["priority"]>("High Priority");
  const [selectedPlant, setSelectedPlant] = useState(plants[0]?.name || "All Zones");
  const [newIcon, setNewIcon] = useState("water_drop");

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    onAddTask({
      title: newTitle,
      due: newDue,
      priority: newPriority,
      plantName: selectedPlant,
      zone: "Zone B",
      icon: newIcon,
    });

    setNewTitle("");
    setShowAddForm(false);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full p-6 shadow-2xl border border-[#e2e3e0] animate-fadeIn max-h-[85vh] flex flex-col">
        <div className="flex items-center justify-between pb-4 border-b border-[#e2e3e0]">
          <div>
            <h3 className="font-heading text-xl font-bold text-[#012d1d]">Garden Task Manager</h3>
            <p className="text-xs text-[#717973]">
              {tasks.filter((t) => !t.completed).length} active tasks remaining
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowAddForm(!showAddForm)}
              className="text-xs bg-[#1b4332] text-white px-3 py-1.5 rounded-lg font-bold hover:bg-[#00452d] flex items-center gap-1 cursor-pointer"
            >
              <span className="material-symbols-outlined text-sm">
                {showAddForm ? "list" : "add"}
              </span>
              <span>{showAddForm ? "View Tasks" : "New Task"}</span>
            </button>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full hover:bg-[#f3f4f1] text-[#717973] flex items-center justify-center cursor-pointer"
            >
              ✕
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto py-4 space-y-3">
          {showAddForm ? (
            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div>
                <label className="font-bold text-[#012d1d] block mb-1">Task Title:</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Foliar Calcium Spray, Prune suckers"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full p-2.5 bg-[#f9faf6] border border-[#e2e3e0] rounded-lg text-xs text-[#1a1c1a] focus:ring-1 focus:ring-[#1b4332]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-[#012d1d] block mb-1">Due Timing:</label>
                  <input
                    type="text"
                    value={newDue}
                    onChange={(e) => setNewDue(e.target.value)}
                    className="w-full p-2.5 bg-[#f9faf6] border border-[#e2e3e0] rounded-lg text-xs text-[#1a1c1a]"
                  />
                </div>

                <div>
                  <label className="font-bold text-[#012d1d] block mb-1">Priority:</label>
                  <select
                    value={newPriority}
                    onChange={(e) => setNewPriority(e.target.value as GardenTask["priority"])}
                    className="w-full p-2.5 bg-[#f9faf6] border border-[#e2e3e0] rounded-lg text-xs text-[#1a1c1a]"
                  >
                    <option value="High Priority">High Priority</option>
                    <option value="Routine">Routine</option>
                    <option value="Nutrition">Nutrition</option>
                    <option value="Urgent">Urgent</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-[#012d1d] block mb-1">Target Plant:</label>
                  <select
                    value={selectedPlant}
                    onChange={(e) => setSelectedPlant(e.target.value)}
                    className="w-full p-2.5 bg-[#f9faf6] border border-[#e2e3e0] rounded-lg text-xs text-[#1a1c1a]"
                  >
                    {plants.map((p) => (
                      <option key={p.id} value={p.name}>
                        {p.name}
                      </option>
                    ))}
                    <option value="All Zones">All Zones</option>
                  </select>
                </div>

                <div>
                  <label className="font-bold text-[#012d1d] block mb-1">Action Icon:</label>
                  <select
                    value={newIcon}
                    onChange={(e) => setNewIcon(e.target.value)}
                    className="w-full p-2.5 bg-[#f9faf6] border border-[#e2e3e0] rounded-lg text-xs text-[#1a1c1a]"
                  >
                    <option value="water_drop">Watering (water_drop)</option>
                    <option value="science">Nutrition (science)</option>
                    <option value="search">Inspection (search)</option>
                    <option value="content_cut">Pruning (content_cut)</option>
                    <option value="tune">Sensor Calibration (tune)</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-[#1b4332] text-white p-3 rounded-lg font-bold text-xs hover:bg-[#00452d] transition-colors cursor-pointer"
              >
                Add Garden Task
              </button>
            </form>
          ) : (
            tasks.map((task) => (
              <div
                key={task.id}
                className={`flex items-center justify-between p-3.5 rounded-xl border transition-all ${
                  task.completed
                    ? "bg-[#f3f4f1] border-[#e2e3e0] opacity-60"
                    : "bg-white border-[#e2e3e0] hover:border-[#1b4332]"
                }`}
              >
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => onToggleTask(task.id)}
                    className={`w-7 h-7 rounded-full flex items-center justify-center border transition-all cursor-pointer ${
                      task.completed
                        ? "bg-[#1b4332] border-[#1b4332] text-white"
                        : "border-[#c1c8c2] text-transparent hover:border-[#1b4332]"
                    }`}
                  >
                    <span className="material-symbols-outlined text-[14px]">check</span>
                  </button>

                  <div>
                    <h4
                      className={`text-xs font-bold text-[#012d1d] ${
                        task.completed ? "line-through text-[#717973]" : ""
                      }`}
                    >
                      {task.title}
                    </h4>
                    <p className="text-[11px] text-[#717973]">
                      {task.plantName} • {task.due}
                    </p>
                  </div>
                </div>

                <span
                  className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                    task.priority === "High Priority"
                      ? "bg-[#d8f3dc] text-[#1b4332]"
                      : task.priority === "Routine"
                      ? "bg-[#e2e3e0] text-[#414844]"
                      : "bg-[#d8f3dc] text-[#1b4332]"
                  }`}
                >
                  {task.priority}
                </span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
