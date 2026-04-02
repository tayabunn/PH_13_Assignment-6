import { Play } from "lucide-react";

const Banner = () => {
  return (
    <>
      <section id="home" className="bg-base-200 py-24">
        <div className="section-container flex flex-col items-center gap-12 lg:flex-row">
          <div className="max-w-xl flex-1">
            <div className="badge badge-info mb-6 rounded-full border-none bg-blue-50 px-4 py-4 text-xs font-bold uppercase tracking-widest text-blue-700">
              New: AI-Powered Solution
            </div>
            <h1 className="mb-6 text-5xl leading-tight font-bold tracking-tight text-slate-900 lg:text-7xl">
              Supercharge Your
              <br />
              Digital Workflow
            </h1>
            <p className="mb-8 text-lg leading-relaxed font-medium text-base-content/70">
              Access premium AI tools, design assets, templates, and productivity
              software, all in one place. Start creating faster today.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <a href="#products" className="btn btn-primary h-12 rounded-full px-8 text-base font-bold shadow-sm">
                Explore Products
              </a>
              <button
                type="button"
                aria-label="watch product demo"
                className="btn btn-outline h-12 gap-2 rounded-full bg-base-100 px-8 text-base font-bold hover:border-primary hover:bg-primary hover:text-primary-content"
              >
                <span className="flex h-5 w-5 items-center justify-center rounded-full border-2 border-current text-xs">
                  <Play className="h-3 w-3 fill-current" />
                </span>
                Watch Demo
              </button>
            </div>
          </div>

          <div className="relative w-full flex-1 pl-8">
            <div className="absolute inset-0 translate-x-12 translate-y-12 rounded-full bg-primary opacity-30 blur-[100px]"></div>
            <img
              src="/banner.png"
              alt="Preview of the DigiTools platform"
              className="relative h-[590px] w-full rounded-3xl object-cover shadow-2xl aspect-square md:aspect-3/4"
            />
          </div>
        </div>
      </section>

      <section className="bg-linear-to-r from-blue-600 to-primary py-16">
        <div className="section-container flex flex-col items-center justify-between gap-10 md:flex-row">
          <div className="flex-1 text-center">
            <p className="mb-2 text-5xl font-bold tracking-tight text-white">50K+</p>
            <p className="text-lg font-semibold text-primary-content opacity-90">Active Users</p>
          </div>
          <div className="hidden h-16 w-px bg-white/20 md:block"></div>
          <div className="flex-1 text-center">
            <p className="mb-2 text-5xl font-bold tracking-tight text-white">200+</p>
            <p className="text-lg font-semibold text-primary-content opacity-90">Premium Tools</p>
          </div>
          <div className="hidden h-16 w-px bg-white/20 md:block"></div>
          <div className="flex-1 text-center">
            <p className="mb-2 text-5xl font-bold tracking-tight text-white">4.9</p>
            <p className="text-lg font-semibold text-primary-content opacity-90">Rating</p>
          </div>
        </div>
      </section>
    </>
  );
};

export default Banner;
