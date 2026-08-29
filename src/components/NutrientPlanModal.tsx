import React, { useState } from "react";

interface NutrientPlanModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const NutrientPlanModal: React.FC<NutrientPlanModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [applied, setApplied] = useState(false);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-xl w-full p-6 shadow-2xl border border-[#e2e3e0] animate-fadeIn max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between pb-4 border-b border-[#e2e3e0]">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-[#aeeecb] text-[#316e52] flex items-center justify-center font-bold">
              <span className="material-symbols-outlined text-lg">science</span>
            </div>
            <div>
              <h3 className="font-heading text-lg font-bold text-[#012d1d]">
                Flowering Stage Nutrient Protocol
              </h3>
              <p className="text-xs text-[#717973]">Target: Thai Dragon Chilli & Roma Tomato</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full hover:bg-[#f3f4f1] text-[#717973] flex items-center justify-center cursor-pointer"
          >
            ✕
          </button>
        </div>

        <div className="space-y-4 py-4 text-xs">
          <div className="p-4 bg-[#f9faf6] rounded-xl border border-[#e2e3e0]">
            <h4 className="font-heading font-bold text-[#012d1d] mb-2 text-sm">
              Recommended Formulation: NPK 8-15-22 + Cal-Mag
            </h4>
            <p className="text-[#414844] leading-relaxed">
              To support flower bud retention and increase pepper wall thickness, reduce nitrogen
              and boost phosphorus (P) and potassium (K).
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="bg-[#f3f4f1] p-3 rounded-lg text-center">
              <span className="text-[10px] text-[#717973] uppercase font-bold">Target EC</span>
              <p className="font-heading text-base font-bold text-[#012d1d] mt-0.5">1.8 - 2.2 mS</p>
            </div>
            <div className="bg-[#f3f4f1] p-3 rounded-lg text-center">
              <span className="text-[10px] text-[#717973] uppercase font-bold">Optimal pH</span>
              <p className="font-heading text-base font-bold text-[#012d1d] mt-0.5">5.8 - 6.3</p>
            </div>
            <div className="bg-[#f3f4f1] p-3 rounded-lg text-center">
              <span className="text-[10px] text-[#717973] uppercase font-bold">Frequency</span>
              <p className="font-heading text-base font-bold text-[#012d1d] mt-0.5">Every 3 Days</p>
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="font-heading font-bold text-[#012d1d]">Application Schedule:</h4>
            <div className="space-y-1.5 text-[#414844]">
              <div className="flex items-center justify-between p-2 rounded-md bg-[#f9faf6]">
                <span>Week 1–2 (Bloom Induction)</span>
                <span className="font-bold text-[#012d1d]">NPK 10-20-20 (5ml/gal)</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded-md bg-[#f9faf6]">
                <span>Week 3–4 (Peak Flowering)</span>
                <span className="font-bold text-[#012d1d]">NPK 8-15-22 + 2ml CalMag</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded-md bg-[#f9faf6]">
                <span>Week 5–7 (Fruit Ripening)</span>
                <span className="font-bold text-[#012d1d]">NPK 5-10-25 + Potassium Boost</span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-[#e2e3e0] flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-[#414844] hover:bg-[#f3f4f1] rounded-lg cursor-pointer"
          >
            Close
          </button>
          <button
            onClick={() => setApplied(true)}
            className={`px-5 py-2 text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 cursor-pointer shadow-xs ${
              applied
                ? "bg-[#2c694e] text-white"
                : "bg-[#1b4332] text-white hover:bg-[#00452d]"
            }`}
          >
            {applied ? (
              <>
                <span className="material-symbols-outlined text-sm">check</span>
                <span>Plan Applied to Controller</span>
              </>
            ) : (
              <>
                <span className="material-symbols-outlined text-sm">tune</span>
                <span>Apply Plan to Sensors</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
