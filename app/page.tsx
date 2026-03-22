"use client"

export default function Home() {
  return (
    <main className="min-h-screen bg-black flex flex-col items-center justify-center relative overflow-hidden">
      {/* Floating orbs - pink and white */}
      <div className="absolute top-[15%] left-[10%] w-72 h-72 bg-pink-500/20 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-[20%] right-[15%] w-96 h-96 bg-pink-600/15 rounded-full blur-[150px] animate-pulse" style={{ animationDelay: '1s' }} />
      <div className="absolute top-[40%] right-[25%] w-64 h-64 bg-white/5 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '2s' }} />
      <div className="absolute bottom-[35%] left-[20%] w-48 h-48 bg-pink-400/10 rounded-full blur-[80px] animate-pulse" style={{ animationDelay: '0.5s' }} />
      
      {/* Subtle floating circles */}
      <div className="absolute top-[25%] right-[10%] w-2 h-2 bg-pink-400/60 rounded-full animate-bounce" style={{ animationDuration: '3s' }} />
      <div className="absolute top-[60%] left-[8%] w-1.5 h-1.5 bg-white/40 rounded-full animate-bounce" style={{ animationDuration: '4s', animationDelay: '1s' }} />
      <div className="absolute bottom-[25%] right-[30%] w-1 h-1 bg-pink-300/50 rounded-full animate-bounce" style={{ animationDuration: '3.5s', animationDelay: '0.5s' }} />
      <div className="absolute top-[35%] left-[30%] w-1.5 h-1.5 bg-white/30 rounded-full animate-bounce" style={{ animationDuration: '4.5s', animationDelay: '2s' }} />

      {/* Gradient lines */}
      <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-pink-500/10 to-transparent" />
      <div className="absolute top-0 right-1/3 w-px h-full bg-gradient-to-b from-transparent via-white/5 to-transparent" />
      
      {/* Content */}
      <div className="relative z-10 text-center px-6">
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light tracking-tight text-white mb-8">
          claritysense.xyz
        </h1>
        
        <div className="flex items-center justify-center gap-4">
          <span className="w-16 h-px bg-gradient-to-r from-transparent to-pink-500/50" />
          <p className="text-base sm:text-lg font-light tracking-[0.3em] uppercase text-white/60">
            Coming Soon
          </p>
          <span className="w-16 h-px bg-gradient-to-l from-transparent to-pink-500/50" />
        </div>
      </div>
    </main>
  )
}
