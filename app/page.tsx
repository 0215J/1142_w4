import Image from "next/image";

export default function Home() {
  return (
    <main className="relative flex h-screen w-full items-center justify-center overflow-hidden bg-slate-950">
      {/* 背景深處的環境光 */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-96 w-96 rounded-full bg-blue-500/10 blur-[150px]"></div>

      {/* 名片容器：控制整體懸停效果 */}
      <div className="group relative w-80">
        
        {/* --- 核心：流動燈條邊框 --- */}
        {/* 這層負責在 Hover 時顯示轉動的漸層光圈 */}
        <div className="absolute -inset-[2px] rounded-2xl bg-gradient-to-r from-transparent via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100">
          <div className="absolute inset-0 animate-[spin_3s_linear_infinite] rounded-2xl bg-[conic-gradient(from_0deg,transparent_20%,#06b6d4_50%,#8b5cf6_80%,transparent_100%)]"></div>
        </div>

        {/* 卡片主體內容層 */}
        <div className="relative flex flex-col items-center rounded-2xl bg-slate-900 px-8 py-10 shadow-2xl border border-white/10">
          
          {/* 大頭貼 (JL) */}
          <div className="relative mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-slate-800 border border-white/10 shadow-inner">
            <span className="text-3xl font-black text-white tracking-tighter">JL</span>
            {/* 小裝飾：右上角在線狀態 */}
            <div className="absolute top-1 right-1 h-4 w-4 rounded-full border-2 border-slate-900 bg-emerald-500"></div>
          </div>

          {/* 姓名與職稱 */}
          <div className="text-center">
            <h1 className="text-3xl font-bold tracking-tight text-white group-hover:text-cyan-400 transition-colors">
              李華強
            </h1>
            <p className="mt-1 text-xs font-medium uppercase tracking-[0.3em] text-slate-500">
              John Lee
            </p>
          </div>

          <div className="my-6 h-[1px] w-full bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>

          {/* 專業標籤 */}
          <div className="flex flex-wrap justify-center gap-2">
            {["Next.js", "Tailwind", "Product"].map((tag) => (
              <span key={tag} className="rounded-md bg-white/5 px-2 py-1 text-[10px] font-mono text-slate-400 border border-white/5">
                {tag}
              </span>
            ))}
          </div>

          {/* Connect With Me 按鈕 - 已連結至 LinkedIn */}
          <a
            href="https://www.linkedin.com/in/hua-chiang-lee/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-bold text-black transition-all hover:bg-cyan-400 hover:scale-[1.02] active:scale-95 shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-cyan-500/40"
          >
            Connect With Me
            <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
            </svg>
          </a>
        </div>
      </div>
    </main>
  );
}