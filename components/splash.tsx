export function Splash() {
  return (
    <div className="fixed inset-0 bg-gradient-to-br from-primary via-accent to-primary flex items-center justify-center">
      <div className="flex flex-col items-center gap-6 animate-fade-in">
        <div className="w-32 h-32 bg-white/10 backdrop-blur-sm rounded-3xl flex items-center justify-center border border-white/20">
          {/* Placeholder for your image */}
          <div className="w-24 h-24 bg-white/20 rounded-2xl flex items-center justify-center">
            <span className="text-4xl font-bold text-white">LOGO</span>
          </div>
        </div>
        <h1 className="text-3xl font-bold text-white text-balance text-center">Welcome to My App</h1>
        <div className="flex gap-2">
          <div className="w-2 h-2 bg-white/60 rounded-full animate-bounce [animation-delay:0ms]" />
          <div className="w-2 h-2 bg-white/60 rounded-full animate-bounce [animation-delay:150ms]" />
          <div className="w-2 h-2 bg-white/60 rounded-full animate-bounce [animation-delay:300ms]" />
        </div>
      </div>
    </div>
  )
}
