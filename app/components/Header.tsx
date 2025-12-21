import Link from "next/link";
import Image from "next/image";


export default function Header() {
    return (
              <header className="flex items-center justify-between px-8 py-5 border-b border-white/10 relative z-20 bg-[#121212]">
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <span className="material-symbols-outlined text-primary text-3xl">timer</span>
            <h1 className="text-xl font-bold tracking-tight text-white">
              SERODORO
            </h1>
          </Link>
          <Link href="/todo" className="text-sb font-medium text-gray-300 uppercase hover:text-white transition-colors cursor-pointer ml-4">Todo</Link>
        </div>
        <div className="flex items-center gap-6">
          <div className="hidden md:flex items-center gap-2 bg-white/5 px-4 py-2 rounded-full border border-white/5">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
            <span className="text-xs font-medium text-gray-300 uppercase tracking-widest">System Online</span>
          </div>
          {/* TODO: Connect user profile data */}
          <div 
            className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10 border-2 border-primary/20" 
            data-alt="User profile avatar showing a stylized cyberpunk character" 
            style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAerU1GIf1LD4yYVOTRVd19R9LG-TCUFZr0ADElgMB7wuFZsqVc043ZkYN66ZrYaqfp6cWbeGIuKwSX2qoSQn0Y0UGchu6ITdDAkXHTmjiy7SVZ7dNgwdg6auDaT0lyY8ZnhdZyO4KAO5z0UYxUEIlS68_RYfccr4BbF3KqHfqbfFRuvc0BptFZeCJEo56a0eMghJ3mO3co__sPJg4b0ziHVYBXTzGynwFauhcrDWAvVbb935BvP7nRLUn4ySy89zsTJGYubZpEnGA")' }}
          ></div>
        </div>
      </header>
    );
}