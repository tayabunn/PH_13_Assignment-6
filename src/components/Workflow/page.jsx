import { Check } from "lucide-react";

const Workflow = () => {
  return (
    <section id="workflow" className="relative overflow-hidden bg-linear-to-r from-blue-600 to-primary px-6 py-24">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03]"></div>
      <div className="section-container relative z-10 mx-auto max-w-4xl text-center">
        <h2 className="mb-6 text-4xl font-bold tracking-tight text-white md:text-5xl">
          Ready To Transform Your Workflow?
        </h2>
        <p className="mx-auto mb-12 max-w-2xl text-lg leading-relaxed font-medium text-primary-content/80">
          Join thousands of professionals who are already using DigiTools to work smarter.
          Start your free trial today.
        </p>

        <div className="mb-12 flex flex-col justify-center gap-4 sm:flex-row">
          <a href="#products" className="btn h-14 rounded-full border-white bg-white px-10 text-lg font-bold text-primary shadow-xl hover:border-base-200 hover:bg-base-200">
            Explore Products
          </a>
          <a href="#pricing" className="btn btn-outline h-14 rounded-full border-2 border-white/30 px-10 text-lg font-bold text-white transition-all hover:border-white hover:bg-white/10">
            View Pricing
          </a>
        </div>

        <div className="flex flex-col flex-wrap items-center justify-center gap-8 text-[15px] font-bold text-white sm:flex-row">
          <span className="flex items-center gap-2">
            <div className="flex h-5 w-5 items-center justify-center rounded-full bg-success text-success-content">
              <Check className="h-3.5 w-3.5" />
            </div>
            14-day free trial
          </span>
          <span className="flex items-center gap-2">
            <div className="flex h-5 w-5 items-center justify-center rounded-full bg-success text-success-content">
              <Check className="h-3.5 w-3.5" />
            </div>
            No credit card required
          </span>
          <span className="flex items-center gap-2">
            <div className="flex h-5 w-5 items-center justify-center rounded-full bg-success text-success-content">
              <Check className="h-3.5 w-3.5" />
            </div>
            Cancel anytime
          </span>
        </div>
      </div>
    </section>
  );
};

export default Workflow;
