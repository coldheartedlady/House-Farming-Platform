import React, { useState } from "react";
import { Plant } from "../types";
import { APP_IMAGES } from "../data/initialData";

interface AddPlantModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddPlant: (plant: Plant) => void;
}

export const AddPlantModal: React.FC<AddPlantModalProps> = ({
  isOpen,
  onClose,
  onAddPlant,
}) => {
  const [name, setName] = useState("");
  const [variety, setVariety] = useState("");
  const [stage, setStage] = useState<Plant["stage"]>("Vegetative");
  const [location, setLocation] = useState("Zone C, Balcony Box 1");
  const [imageUrl, setImageUrl] = useState(APP_IMAGES.romaTomato);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const newPlant: Plant = {
      id: `plant-${Date.now()}`,
      name,
      variety: variety || name,
      scientificName: `${name} domestica`,
      stage,
      daysOld: 14,
      healthIndex: 95,
      moisture: "Optimal",
      moisturePercentage: 70,
      moistureStatus: "Optimal",
      dli: "15 mol/m²",
      dliValue: 15,
      temperature: 24,
      lightHours: 8,
      nutritionStatus: "Balanced",
      npkRatio: "NPK 10-10-10",
      plantedDate: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
      expectedHarvestDate: "In ~45 days",
      location,
      batchId: `#CROP-${Math.floor(100 + Math.random() * 900)}`,
      imageUrl: imageUrl || APP_IMAGES.romaTomato,
      aiInsight:
        "Newly introduced subject. Maintain stable root-zone moisture and avoid excessive direct radiation during acclimation.",
      timeline: [
        { day: 0, title: "Day 0", description: "Seeded / Potted", completed: true, icon: "grass" },
        { day: 14, title: "Day 14", description: "Vegetative Phase", completed: true, active: true, icon: "nest_eco_leaf" },
        { day: 35, title: "Day 35", description: "Flowering Trigger", completed: false, icon: "local_florist" },
        { day: 60, title: "Day 60", description: "Harvest Season", completed: false, icon: "shopping_basket" },
      ],
    };

    onAddPlant(newPlant);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-[#e2e3e0] animate-fadeIn">
        <div className="flex items-center justify-between pb-4 border-b border-[#e2e3e0]">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#1b4332] text-xl">potted_plant</span>
            <h3 className="font-heading text-lg font-bold text-[#012d1d]">Add Plant Subject</h3>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full hover:bg-[#f3f4f1] text-[#717973] flex items-center justify-center cursor-pointer"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 py-4 text-xs">
          <div>
            <label className="font-bold text-[#012d1d] block mb-1">Crop Name:</label>
            <input
              type="text"
              required
              placeholder="e.g. Sweet Genovese Basil, Jalapeño"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full p-2.5 bg-[#f9faf6] border border-[#e2e3e0] rounded-lg text-xs text-[#1a1c1a]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="font-bold text-[#012d1d] block mb-1">Cultivar / Variety:</label>
              <input
                type="text"
                placeholder="e.g. Heirloom Organic"
                value={variety}
                onChange={(e) => setVariety(e.target.value)}
                className="w-full p-2.5 bg-[#f9faf6] border border-[#e2e3e0] rounded-lg text-xs text-[#1a1c1a]"
              />
            </div>

            <div>
              <label className="font-bold text-[#012d1d] block mb-1">Current Stage:</label>
              <select
                value={stage}
                onChange={(e) => setStage(e.target.value as Plant["stage"])}
                className="w-full p-2.5 bg-[#f9faf6] border border-[#e2e3e0] rounded-lg text-xs text-[#1a1c1a]"
              >
                <option value="Germination">Germination</option>
                <option value="Vegetative">Vegetative</option>
                <option value="Flowering">Flowering</option>
                <option value="Fruiting">Fruiting</option>
                <option value="Harvest Ready">Harvest Ready</option>
              </select>
            </div>
          </div>

          <div>
            <label className="font-bold text-[#012d1d] block mb-1">Grow Location / Bed:</label>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full p-2.5 bg-[#f9faf6] border border-[#e2e3e0] rounded-lg text-xs text-[#1a1c1a]"
            />
          </div>

          <div className="pt-2 flex justify-end gap-3 border-t border-[#e2e3e0]">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold text-[#414844] hover:bg-[#f3f4f1] rounded-lg cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-[#1b4332] text-white px-5 py-2 rounded-lg text-xs font-bold hover:bg-[#00452d] cursor-pointer shadow-xs"
            >
              Add to Garden
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
