import { MatchaCanvas } from '@/components/MatchaCanvas';
import { Navbar } from '@/components/Navbar';

const StorySection = ({ 
  children, 
  className = "" 
}: { 
  children: React.ReactNode; 
  className?: string 
}) => (
  <section className={`min-h-[100vh] md:h-[100vh] w-full flex items-center px-6 md:px-24 py-20 md:py-0 pointer-events-none relative z-10 ${className}`}>
    <div className="max-w-xl w-full">
      {children}
    </div>
  </section>
);

export default function Home() {
  return (
    <main className="relative bg-black min-h-[500vh]">
      <Navbar />
      
      {/* Background Image Sequence */}
      <MatchaCanvas />

      {/* Storytelling Overlays */}
      <div className="relative z-10">
        {/* Intro */}
        <StorySection className="justify-center text-center max-w-none">
          <div className="max-w-3xl mx-auto space-y-4">
            <h1 className="text-[14vw] sm:text-6xl md:text-8xl font-bold tracking-tighter premium-gradient-text leading-[0.85] md:leading-[0.9]">
              THE<br />MATCHA<br />HOUSE
            </h1>
            <p className="text-[10px] sm:text-base md:text-2xl text-white/40 font-light tracking-[0.2em] md:tracking-[0.3em] uppercase">
              Pure. Potent. Perfect.
            </p>
          </div>
        </StorySection>

        {/* Impact */}
        <StorySection className="justify-center text-center md:justify-start md:text-left">
          <div className="space-y-4 md:space-y-6 mx-auto md:mx-0">
            <h2 className="text-4xl sm:text-4xl md:text-6xl font-bold tracking-tight text-white/90 leading-tight">
              Collision of <br className="md:hidden" /><span className="text-blue-500">Flavor.</span>
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-white/60 leading-relaxed font-light max-w-xs md:max-w-sm mx-auto md:mx-0">
              Premium grade Japanese matcha meets hand-crafted espresso. 
              A sensory impact designed for the modern ritual.
            </p>
          </div>
        </StorySection>

        {/* Texture */}
        <StorySection className="justify-center text-center md:justify-end md:text-right">
          <div className="space-y-4 md:space-y-6 mx-auto md:ml-auto md:mr-0">
            <h2 className="text-4xl sm:text-4xl md:text-6xl font-bold tracking-tight text-white/90 leading-tight">
              Chilled to <br />Perfection.
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-white/60 leading-relaxed font-light max-w-xs md:max-w-sm mx-auto md:ml-auto md:mr-0">
              Silky smooth consistency. 
              Balanced energy that lasts all day, without the crash.
            </p>
          </div>
        </StorySection>

        {/* Final CTA */}
        <StorySection className="justify-center text-center max-w-none">
          <div className="max-w-2xl mx-auto space-y-8 md:space-y-12">
            <div className="space-y-4">
              <h2 className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tighter text-white leading-tight">
                Experience <br className="sm:hidden" />the Energy.
              </h2>
              <p className="text-xs sm:text-sm md:text-lg text-white/40 uppercase tracking-[0.2em]">
                Visit our flagship garden houses.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-6 pointer-events-auto px-4 sm:px-0">
              <button className="w-full sm:w-auto bg-white text-black px-8 py-4 rounded-full text-[10px] md:text-sm font-bold tracking-widest hover:scale-105 transition-transform uppercase">
                Find Nearest Location
              </button>
              <button className="w-full sm:w-auto border border-white/20 text-white px-8 py-4 rounded-full text-[10px] md:text-sm font-bold tracking-widest hover:bg-white/10 transition-colors uppercase">
                Explore Menu
              </button>
            </div>
          </div>
        </StorySection>
      </div>

      {/* Ending Page / Footer Section */}
      <section className="relative z-20 bg-black border-t border-white/5 pt-20 md:pt-32 pb-12 md:pb-16 px-6 md:px-24">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
          <div className="md:col-span-2 space-y-6">
            <h3 className="text-xl md:text-2xl font-bold tracking-tighter text-white">THE MATCHA HOUSE</h3>
            <p className="text-sm md:text-base text-white/40 max-w-sm font-light leading-relaxed">
              We believe in the ritual of the pause. Our mission is to provide the perfect collision of traditional Japanese tea craft and modern espresso culture.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-8 md:block md:space-y-6">
            <div className="space-y-6">
              <h4 className="text-[10px] md:text-xs font-bold text-white uppercase tracking-[0.3em]">Navigate</h4>
              <ul className="space-y-3 md:space-y-4 text-xs md:text-sm text-white/40 font-light">
                <li><a href="#" className="hover:text-white transition-colors">Locations</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Our Menu</a></li>
                <li><a href="#" className="hover:text-white transition-colors">The Process</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Journal</a></li>
              </ul>
            </div>
            <div className="space-y-6 md:mt-8">
              <h4 className="text-[10px] md:text-xs font-bold text-white uppercase tracking-[0.3em]">Social</h4>
              <ul className="space-y-3 md:space-y-4 text-xs md:text-sm text-white/40 font-light">
                <li><a href="#" className="hover:text-white transition-colors">Instagram</a></li>
                <li><a href="#" className="hover:text-white transition-colors">TikTok</a></li>
                <li><a href="#" className="hover:text-white transition-colors">X (Twitter)</a></li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="mt-20 md:mt-32 pt-12 md:pt-16 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[8px] md:text-[10px] text-white/20 uppercase tracking-[0.4em] text-center md:text-left">
          <p>© 2026 THE MATCHA HOUSE. All rights reserved.</p>
          <div className="flex gap-6 md:gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </section>
    </main>
  );
}
