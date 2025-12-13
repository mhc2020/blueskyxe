import testimonials from "../data/testimonials";
import RevealSection from "./RevealSection";

const TestimonialsSection = () => {
  return (
    <RevealSection id="testimonials" className="mt-16 scroll-mt-24">
      <div className="rounded-3xl bg-slate-900/80 p-6 shadow-soft sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-2xl font-bold text-slate-50 sm:text-3xl">
              What Our Clients Say
            </h2>
            <p className="mt-2 text-sm text-slate-300">
              Real stories from homeowners and partners who trusted us with
              their vision.
            </p>
          </div>
          <span className="inline-flex items-center rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
            100% satisfaction across recent projects
          </span>
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {testimonials.map((test, index) => (
            <div
              key={test.id}
              className="rounded-2xl bg-slate-950/60 p-4 text-sm text-slate-200 shadow-soft transition hover:-translate-y-1 hover:bg-slate-950/90"
              style={{
                transitionDelay: `${index * 80}ms`,
              }}
            >
              <p className="text-xs text-slate-300">“{test.comment}”</p>
              <div className="mt-4">
                <p className="text-sm font-semibold text-slate-50">
                  {test.name}
                </p>
                {test.role && (
                  <p className="text-xs text-slate-400">{test.role}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </RevealSection>
  );
};
export default TestimonialsSection;
