import logo from "./assets/logo/logo_bluskyxe.jpg";
import ContactSection from "./components/ContactSection";
import FooterSection from "./components/FooterSection";
import HeroCarousel from "./components/HeroCarousel";
import ProjectsSection from "./components/ProjectsSection";
import RightSideMenu from "./components/RightSideMenu";
import TestimonialsSection from "./components/TestimonialsSection";

const App = () => {
  return (
    <div className="relative min-h-screen bg-gradient-to-b from-slate-950 via-slate-950 to-slate-900">
      <div className="pointer-events-none fixed inset-0 opacity-40">
        {/* subtle background blobs */}
        <div className="absolute -left-32 top-10 h-64 w-64 rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-64 w-64 rounded-full bg-indigo-500/20 blur-3xl" />
      </div>

      <RightSideMenu />

      <main className="relative mx-auto max-w-6xl px-4 pb-10 pt-6 sm:px-6 sm:pt-10">
        {/* Top brand bar */}
        <header className="mb-6 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="h-16 w-16 rounded-xl bg-white p-1 shadow-soft sm:h-20 sm:w-20">
              <img
                src={logo}
                alt="Blueskyxe Builders Logo"
                className="h-full w-full object-cover"
              />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-50 sm:text-base">
                Blueskyxe Builders
              </p>
              <p className="text-xs text-slate-400">
                Building beautiful homes, one foundation at a time.
              </p>
            </div>
          </div>
          <div className="hidden text-xs text-slate-300 sm:block">
            <p>Serving Saskatoon & surrounding areas</p>
            <p>Custom homes • Renovations • Developments</p>
          </div>
        </header>

        <HeroCarousel />
        <ProjectsSection />
        <ContactSection />
        <TestimonialsSection />
        <FooterSection />
      </main>
    </div>
  );
};

export default App;
