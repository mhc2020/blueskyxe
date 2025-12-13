import RevealSection from "./RevealSection";

const FooterSection = () => {
  return (
    <RevealSection id="footer" className="mt-16 scroll-mt-24 pb-10 sm:pb-12">
      <footer className="rounded-3xl bg-slate-900/90 px-6 py-6 shadow-soft sm:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-lg font-semibold text-slate-50">
              Skyline Builders
            </h3>
            <p className="mt-1 text-xs text-slate-400">
              Building beautiful, lasting homes in and around Regina.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-300">
            <div>
              <p>Email: hello@skylinebuilders.ca</p>
              <p>Phone: (306) 555-0123</p>
            </div>
            <div className="flex gap-3">
              <a
                href="#"
                className="rounded-full border border-slate-600 px-3 py-1 transition hover:border-primary hover:text-primary"
              >
                Facebook
              </a>
              <a
                href="#"
                className="rounded-full border border-slate-600 px-3 py-1 transition hover:border-primary hover:text-primary"
              >
                Instagram
              </a>
            </div>
          </div>
        </div>
        <div className="mt-4 border-t border-slate-800 pt-3 text-xs text-slate-500">
          © {new Date().getFullYear()} Skyline Builders. All rights reserved.
        </div>
      </footer>
    </RevealSection>
  );
};
export default FooterSection;
