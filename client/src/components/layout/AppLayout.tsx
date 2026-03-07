import { Link, useLocation } from "wouter";
import { LayoutDashboard, BookText, Wallet, Settings } from "lucide-react";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();

  return (
    <div className="min-h-screen flex w-full bg-background text-foreground overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 flex-shrink-0 border-r border-white/10 bg-card/40 backdrop-blur-xl hidden md:flex flex-col">
        <div className="h-16 flex items-center px-6 border-b border-white/10">
          <Wallet className="w-6 h-6 text-primary mr-3" />
          <span className="font-display font-bold text-xl tracking-tight">Portföy<span className="text-primary">Tracker</span></span>
        </div>
        
        <div className="flex-1 py-6 px-4 flex flex-col gap-2">
          <Link href="/">
            <a className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
              location === "/" 
                ? "bg-primary/10 text-primary border border-primary/20 shadow-[0_0_15px_-3px_rgba(16,185,129,0.2)]" 
                : "text-muted-foreground hover:text-foreground hover:bg-white/5"
            }`}>
              <LayoutDashboard className="w-5 h-5" />
              <span className="font-medium">Dashboard</span>
            </a>
          </Link>
          <Link href="/docs">
            <a className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
              location === "/docs" 
                ? "bg-primary/10 text-primary border border-primary/20 shadow-[0_0_15px_-3px_rgba(16,185,129,0.2)]" 
                : "text-muted-foreground hover:text-foreground hover:bg-white/5"
            }`}>
              <BookText className="w-5 h-5" />
              <span className="font-medium">Dokümantasyon</span>
            </a>
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden relative">
        {/* Subtle background glow */}
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary/5 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-blue-500/5 blur-[120px] pointer-events-none" />
        
        {/* Mobile Header */}
        <header className="h-16 md:hidden flex items-center px-4 border-b border-white/10 bg-card/40 backdrop-blur-xl z-10">
          <Wallet className="w-6 h-6 text-primary mr-3" />
          <span className="font-display font-bold text-lg">Portföy<span className="text-primary">Tracker</span></span>
          <div className="ml-auto flex gap-4">
            <Link href="/"><LayoutDashboard className={`w-5 h-5 ${location === '/' ? 'text-primary' : 'text-muted-foreground'}`}/></Link>
            <Link href="/docs"><BookText className={`w-5 h-5 ${location === '/docs' ? 'text-primary' : 'text-muted-foreground'}`}/></Link>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-4 md:p-8 z-10">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}
