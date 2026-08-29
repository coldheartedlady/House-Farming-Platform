import React from "react";
import { AppView } from "../types";
import { APP_IMAGES } from "../data/initialData";

interface LandingPageProps {
  onStartGrowing: () => void;
  onExploreDashboard: () => void;
  onOpenDiagnosis: () => void;
  onOpenAIChat: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  onStartGrowing,
  onExploreDashboard,
  onOpenDiagnosis,
  onOpenAIChat,
}) => {
  return (
    <div className="min-h-screen bg-[#f9faf6] text-[#1a1c1a] font-sans antialiased overflow-x-hidden selection:bg-[#aeeecb] selection:text-[#316e52]">
      {/* Navbar Component */}
      <nav className="fixed top-0 w-full z-50 bg-[#f9faf6]/90 backdrop-blur-md border-b border-[#e2e3e0] shadow-2xs transition-all duration-300">
        <div className="max-w-[1440px] mx-auto flex items-center justify-between px-4 md:px-10 h-16 w-full">
          <div className="flex items-center gap-2 group cursor-pointer" onClick={onExploreDashboard}>
            <span className="material-symbols-outlined text-[#012d1d] text-[28px] group-hover:scale-110 transition-transform duration-300">
              eco
            </span>
            <span className="font-heading text-[22px] font-bold text-[#012d1d] tracking-tight">
              HouseFarm AI
            </span>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-[#414844]">
            <a href="#how-it-works" className="hover:text-[#012d1d] transition-colors">
              How it Works
            </a>
            <a href="#features" className="hover:text-[#012d1d] transition-colors">
              Features
            </a>
            <button onClick={onOpenDiagnosis} className="hover:text-[#012d1d] transition-colors">
              AI Pathology
            </button>
            <button onClick={onOpenAIChat} className="hover:text-[#012d1d] transition-colors">
              Ask AI
            </button>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onExploreDashboard}
              className="hidden md:flex font-medium text-sm text-[#012d1d] hover:bg-[#aeeecb]/40 px-3.5 py-2 rounded-lg transition-colors"
            >
              Sign In
            </button>
            <button
              onClick={onStartGrowing}
              className="bg-[#1b4332] text-white rounded-lg px-4 sm:px-5 py-2.5 text-sm font-medium hover:bg-[#00452d] active:scale-95 transition-all duration-150 shadow-xs flex items-center gap-2"
            >
              <span>Start Growing</span>
              <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </button>
          </div>
        </div>
      </nav>

      <main className="pt-16">
        {/* Hero Section */}
        <section className="relative min-h-[795px] flex flex-col justify-center items-center overflow-hidden hero-pattern px-4 md:px-10 py-12">
          <div className="max-w-[1440px] w-full mx-auto grid md:grid-cols-2 gap-10 md:gap-16 items-center relative z-10">
            {/* Hero Copy */}
            <div className="flex flex-col gap-6 max-w-2xl mt-4 md:mt-0 relative z-20">
              <div className="inline-flex items-center gap-2 bg-[#e2e3e0]/80 px-3 py-1.5 rounded-full w-max text-[#012d1d] text-xs font-semibold border border-[#c1c8c2]/40 shadow-2xs">
                <span className="w-2 h-2 rounded-full bg-[#316e52] animate-pulse"></span>
                Introducing Smart Yield 2.0
              </div>

              <h1 className="font-heading text-4xl sm:text-5xl md:text-[56px] md:leading-[64px] font-bold text-[#012d1d] tracking-tight text-balance">
                Turn your home into a smarter farm.
              </h1>

              <p className="text-base sm:text-lg text-[#414844] max-w-xl leading-relaxed text-pretty">
                HouseFarm AI uses your space, sunlight, climate, plants, and resources to create a
                personalized farming plan — from seed to harvest. No guesswork, just growth.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mt-2">
                <button
                  onClick={onStartGrowing}
                  className="bg-[#1b4332] text-white rounded-lg px-6 py-4 text-sm font-semibold hover:bg-[#00452d] active:scale-95 transition-all duration-150 shadow-md flex items-center justify-center gap-2 group cursor-pointer"
                >
                  <span>Start My Garden</span>
                  <span className="material-symbols-outlined text-[20px] group-hover:translate-x-1 transition-transform">
                    arrow_forward
                  </span>
                </button>

                <button
                  onClick={onExploreDashboard}
                  className="bg-transparent border-[1.5px] border-[#1b4332] text-[#1b4332] rounded-lg px-6 py-4 text-sm font-semibold hover:bg-[#aeeecb]/30 active:scale-95 transition-all duration-150 flex items-center justify-center cursor-pointer shadow-2xs"
                >
                  Explore AI Garden
                </button>
              </div>

              {/* Trust indicators */}
              <div className="mt-4 pt-6 border-t border-[#e2e3e0] flex items-center gap-6">
                <div className="flex -space-x-3">
                  <div className="w-10 h-10 rounded-full border-2 border-[#f9faf6] bg-[#dadad7] overflow-hidden shadow-xs">
                    <img
                      className="w-full h-full object-cover"
                      alt="Urban Farmer"
                      src={APP_IMAGES.avatarYoungGreenhouse}
                    />
                  </div>
                  <div className="w-10 h-10 rounded-full border-2 border-[#f9faf6] bg-[#dadad7] overflow-hidden shadow-xs">
                    <img
                      className="w-full h-full object-cover"
                      alt="Agronomist"
                      src={APP_IMAGES.avatarOlderAgronomist}
                    />
                  </div>
                  <div className="w-10 h-10 rounded-full border-2 border-[#f9faf6] bg-[#dadad7] overflow-hidden shadow-xs">
                    <img
                      className="w-full h-full object-cover"
                      alt="Grower"
                      src={APP_IMAGES.avatarMillennialWoman}
                    />
                  </div>
                </div>

                <div className="flex flex-col">
                  <div className="flex text-[#2c694e] items-center">
                    <span
                      className="material-symbols-outlined text-[16px]"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      star
                    </span>
                    <span
                      className="material-symbols-outlined text-[16px]"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      star
                    </span>
                    <span
                      className="material-symbols-outlined text-[16px]"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      star
                    </span>
                    <span
                      className="material-symbols-outlined text-[16px]"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      star
                    </span>
                    <span
                      className="material-symbols-outlined text-[16px]"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      star
                    </span>
                  </div>
                  <span className="text-xs text-[#414844] font-medium">
                    Trusted by 10,000+ urban growers
                  </span>
                </div>
              </div>
            </div>

            {/* Hero Visual (Bento / Composite) */}
            <div className="relative h-[440px] md:h-[560px] w-full rounded-2xl overflow-hidden shadow-xl">
              {/* Main Background Image */}
              <div className="absolute inset-0 bg-[#eeeeeb] rounded-2xl overflow-hidden">
                <img
                  src={APP_IMAGES.heroBalcony}
                  alt="Modern balcony garden"
                  className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-1000"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10"></div>
              </div>

              {/* Floating AI UI Elements */}
              {/* Sunlight Card */}
              <div className="absolute top-6 left-6 glass-panel rounded-xl p-3.5 flex items-center gap-3 float-animation-1 w-48 shadow-lg">
                <div className="w-10 h-10 rounded-full bg-[#aeeecb] flex items-center justify-center text-[#316e52] shrink-0">
                  <span
                    className="material-symbols-outlined text-xl"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    light_mode
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[11px] text-[#414844]">Sunlight Exposure</span>
                  <span className="font-heading text-base text-[#012d1d] font-bold">Optimal</span>
                </div>
              </div>

              {/* Water Task Card */}
              <div className="absolute top-1/3 right-6 glass-panel rounded-xl p-4 flex flex-col gap-2.5 float-animation-2 w-60 shadow-lg">
                <div className="flex items-center justify-between">
                  <span className="font-heading text-xs text-[#012d1d] font-bold">Today's Tasks</span>
                  <span className="bg-[#ffdad6] text-[#93000a] text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">
                    Urgent
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="mt-0.5 w-7 h-7 rounded-full bg-[#e8e8e5] flex items-center justify-center text-[#012d1d] shrink-0">
                    <span className="material-symbols-outlined text-[16px]">water_drop</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs font-semibold text-[#1a1c1a]">
                      Water Cherry Tomatoes
                    </span>
                    <span className="text-[11px] text-[#414844]">250ml • Zone B</span>
                  </div>
                </div>
              </div>

              {/* Health Tag */}
              <div className="absolute bottom-10 left-8 glass-panel rounded-full px-4 py-2 flex items-center gap-2 float-animation-3 shadow-md">
                <div className="w-2.5 h-2.5 rounded-full bg-[#2c694e] animate-pulse"></div>
                <span className="text-xs text-[#012d1d] font-bold tracking-wide">
                  Plant Health: 98%
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Feature Grid Section */}
        <section id="features" className="py-20 max-w-[1440px] mx-auto px-4 md:px-10 border-t border-[#e2e3e0]">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs uppercase tracking-widest text-[#2c694e] font-bold">
              Autonomous Botanical Intelligence
            </span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-[#012d1d] mt-2 mb-4">
              Everything your home crops need to thrive
            </h2>
            <p className="text-[#414844] text-base">
              Precision agritech previously limited to commercial greenhouse complexes, now adapted
              for balconies, terraces, and home grow racks.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Card 1 */}
            <div className="bg-white p-6 rounded-2xl border border-[#e2e3e0] shadow-soft hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-xl bg-[#aeeecb] flex items-center justify-center text-[#012d1d] mb-4">
                <span className="material-symbols-outlined text-2xl">monitoring</span>
              </div>
              <h3 className="font-heading text-xl font-bold text-[#012d1d] mb-2">
                Real-Time Health Biometrics
              </h3>
              <p className="text-[#414844] text-sm leading-relaxed mb-4">
                Continuous tracking of Daily Light Integral (DLI), moisture saturation, EC levels, and
                nutrient absorption stages with automated alerts.
              </p>
              <button
                onClick={onExploreDashboard}
                className="text-xs font-bold text-[#2c694e] hover:underline flex items-center gap-1"
              >
                View Live Biometrics <span className="material-symbols-outlined text-xs">arrow_forward</span>
              </button>
            </div>

            {/* Card 2 */}
            <div className="bg-white p-6 rounded-2xl border border-[#e2e3e0] shadow-soft hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-xl bg-[#c1ecd4] flex items-center justify-center text-[#012d1d] mb-4">
                <span className="material-symbols-outlined text-2xl">biotech</span>
              </div>
              <h3 className="font-heading text-xl font-bold text-[#012d1d] mb-2">
                Vision AI Plant Doctor
              </h3>
              <p className="text-[#414844] text-sm leading-relaxed mb-4">
                Snap or upload any diseased leaf. Our deep agronomic vision model diagnoses chlorosis,
                pests, fungal spots, and provides step-by-step remedies.
              </p>
              <button
                onClick={onOpenDiagnosis}
                className="text-xs font-bold text-[#2c694e] hover:underline flex items-center gap-1"
              >
                Try Plant Doctor <span className="material-symbols-outlined text-xs">arrow_forward</span>
              </button>
            </div>

            {/* Card 3 */}
            <div className="bg-white p-6 rounded-2xl border border-[#e2e3e0] shadow-soft hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-xl bg-[#aeeecb] flex items-center justify-center text-[#012d1d] mb-4">
                <span className="material-symbols-outlined text-2xl">psychology</span>
              </div>
              <h3 className="font-heading text-xl font-bold text-[#012d1d] mb-2">
                Ask Garden AI Assistant
              </h3>
              <p className="text-[#414844] text-sm leading-relaxed mb-4">
                Personalized agronomy consultations 24/7. Get advice on fertilizing ratios, lighting
                duration, companion planting, and microclimate adaptations.
              </p>
              <button
                onClick={onOpenAIChat}
                className="text-xs font-bold text-[#2c694e] hover:underline flex items-center gap-1"
              >
                Chat with Garden AI <span className="material-symbols-outlined text-xs">arrow_forward</span>
              </button>
            </div>
          </div>
        </section>

        {/* CTA Banner */}
        <section className="bg-[#1b4332] text-white py-16 px-4 md:px-10">
          <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <h2 className="font-heading text-3xl font-bold mb-2">Ready to harvest fresh organic produce at home?</h2>
              <p className="text-[#a5d0b9] text-base">Setup takes less than 2 minutes. Start with zero guesswork.</p>
            </div>
            <button
              onClick={onStartGrowing}
              className="bg-[#c1ecd4] text-[#002114] font-bold px-8 py-3.5 rounded-lg text-base hover:bg-white transition-all shadow-md shrink-0 cursor-pointer active:scale-95"
            >
              Start My Garden Now
            </button>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#f3f4f1] border-t border-[#e2e3e0] py-8 px-4 md:px-10 text-center text-xs text-[#717973]">
        <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#1b4332] text-lg">eco</span>
            <span className="font-heading font-bold text-[#1b4332]">HouseFarm AI</span>
            <span>© {new Date().getFullYear()} All rights reserved.</span>
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:underline">Privacy Policy</a>
            <a href="#" className="hover:underline">Agronomic Terms</a>
            <a href="#" className="hover:underline">API Documentation</a>
          </div>
        </div>
      </footer>
    </div>
  );
};
