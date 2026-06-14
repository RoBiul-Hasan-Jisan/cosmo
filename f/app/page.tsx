import { DetectorForm } from "@/components/detector-form";

export default function Page() {
  return (
    <main className="relative min-h-screen flex items-center justify-center px-4 py-16 bg-black overflow-hidden">

      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center scale-110"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.85), rgba(0,0,0,0.95)), url(/images/bg.png)",
        }}
      />

      {/* Glow Effects */}
      <div className="absolute top-[-120px] left-[-120px] w-[300px] h-[300px] bg-lime-400/30 blur-[120px] rounded-full animate-pulse" />
      <div className="absolute bottom-[-120px] right-[-120px] w-[300px] h-[300px] bg-emerald-500/20 blur-[120px] rounded-full animate-pulse" />

      {/* Content */}
      <div className="relative z-10 w-full max-w-4xl text-center">

        {/* Badge */}
        <div className="inline-block px-4 py-1 mb-6 text-xs tracking-wider text-lime-300 border border-lime-400/30 rounded-full bg-white/5 backdrop-blur">
          AI DETECTION SYSTEM
        </div>

        {/* Title */}
        <h1 className="text-5xl md:text-6xl font-extrabold leading-tight text-transparent bg-clip-text bg-gradient-to-r from-lime-300 via-emerald-400 to-green-500">
          AI vs Human Essay Detector
        </h1>

        {/* Subtitle */}
        <p className="mt-5 text-gray-300 text-base md:text-lg max-w-2xl mx-auto">
          Analyze any essay and instantly determine whether it was written by AI or a human with high-confidence scoring.
        </p>

        {/* Stats Row */}
        <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm text-gray-400">
          <div>⚡ Fast Analysis</div>
          <div>🎯 High Accuracy</div>
          <div>🧠 AI Powered</div>
        </div>

        {/* Glass Card */}
        <div className="mt-10 relative">
          <div className="absolute inset-0 bg-gradient-to-r from-lime-500/20 to-emerald-500/20 blur-2xl rounded-3xl" />

          <div className="relative bg-white/10 backdrop-blur-2xl border border-white/20 rounded-3xl shadow-2xl p-6 md:p-10">
            <DetectorForm />
          </div>
        </div>

        {/* Footer */}
        <p className="mt-8 text-xs text-gray-500">
          Built for research • Powered by AI models • Real-time prediction
        </p>
      </div>
    </main>
  );
}