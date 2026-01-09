function App() {
  return (
    <div className="relative flex min-h-svh items-center justify-center overflow-hidden bg-slate-950 text-slate-100">
      <div
        className="absolute inset-0"
        aria-hidden
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, rgba(59,130,246,0.14), transparent 40%), radial-gradient(circle at 80% 0%, rgba(34,197,94,0.18), transparent 36%)",
        }}
      />

      <div className="relative flex flex-col items-center gap-6 px-6 py-12 text-center">
        <div className="rounded-3xl border border-white/5 bg-white/5 p-6 shadow-2xl shadow-emerald-900/40 backdrop-blur">
          <svg
            width="160"
            height="160"
            viewBox="0 0 160 160"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="drop-shadow-[0_12px_28px_rgba(34,197,94,0.25)]"
          >
            <title>Orgniz</title>
            <circle cx="80" cy="80" r="70" stroke="#1E3A8A" strokeWidth="14" fill="none" />
            <path
              d="M54 48 H106 L54 112 H106"
              stroke="#22C55E"
              strokeWidth="18"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <div className="space-y-3">
          <p className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-emerald-200">
            SaaS Orgniz
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Em breve
          </p>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">Orgniz</h1>
          <p className="text-lg text-slate-300 sm:text-xl">Controle simples, vida leve.</p>
        </div>
      </div>
    </div>
  );
}

export default App;
