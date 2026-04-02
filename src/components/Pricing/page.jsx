import { Check } from "lucide-react";

const Pricing = () => {
  return (
    <section id="pricing" className="bg-base-100 py-24">
      <div className="section-container">
        <div className="mb-20 text-center">
          <h2 className="mb-6 text-4xl font-bold tracking-tight text-slate-900 lg:text-5xl">
            Simple, Transparent Pricing
          </h2>
          <p className="mx-auto max-w-xl text-lg font-semibold text-base-content/70">
            Choose the plan that fits your needs. Upgrade or downgrade anytime.
          </p>
        </div>

        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 md:grid-cols-3">
          <div className="card h-full border border-base-200 bg-base-200 shadow-sm">
            <div className="card-body justify-between p-10">
              <div>
                <h3 className="card-title mb-2 text-2xl font-bold tracking-tight text-slate-900">Starter</h3>
                <p className="mb-8 text-sm font-semibold text-base-content/60">Perfect for getting started</p>
                <div className="mb-8 p-0">
                  <span className="text-5xl font-bold tracking-tight text-slate-900">$0</span>
                  <span className="text-sm font-semibold text-base-content/60">/month</span>
                </div>
                <ul className="mb-10 space-y-4 text-[15px]">
                  <li className="flex items-center gap-3 font-bold text-slate-700">
                    <Check className="h-5 w-5 text-success" />
                    Access to 10 free tools
                  </li>
                  <li className="flex items-center gap-3 font-bold text-slate-700">
                    <Check className="h-5 w-5 text-success" />
                    Basic templates
                  </li>
                  <li className="flex items-center gap-3 font-bold text-slate-700">
                    <Check className="h-5 w-5 text-success" />
                    Community support
                  </li>
                  <li className="flex items-center gap-3 font-bold text-slate-700">
                    <Check className="h-5 w-5 text-success" />
                    1 project per month
                  </li>
                </ul>
              </div>
              <div className="card-actions">
                <button type="button" className="btn btn-primary btn-block h-12 rounded-full font-bold">
                  Get Started Free
                </button>
              </div>
            </div>
          </div>

          <div className="card h-[105%] group border-none bg-linear-to-b from-blue-600 to-primary text-primary-content shadow-2xl md:z-10 md:-mx-4">
            <div className="card-body relative justify-between p-12">
              <div className="badge badge-warning absolute -top-4 left-1/2 rounded-full border-none px-5 py-3 text-xs font-bold uppercase tracking-widest text-warning-content -translate-x-1/2">
                Most Popular
              </div>
              <div>
                <h3 className="card-title mb-2 text-2xl font-bold tracking-tight text-white">Pro</h3>
                <p className="mb-8 text-sm font-medium opacity-80">Best for professionals</p>
                <div className="mb-8">
                  <span className="text-5xl font-bold tracking-tight text-white">$29</span>
                  <span className="text-sm font-medium opacity-80">/month</span>
                </div>
                <ul className="mb-10 space-y-4 text-[15px]">
                  <li className="flex items-center gap-3 font-bold text-white">
                    <div className="flex h-5 w-5 items-center justify-center rounded-full bg-white text-primary">
                      <Check className="h-3.5 w-3.5" />
                    </div>
                    Access to all premium tools
                  </li>
                  <li className="flex items-center gap-3 font-bold text-white">
                    <div className="flex h-5 w-5 items-center justify-center rounded-full bg-white text-primary">
                      <Check className="h-3.5 w-3.5" />
                    </div>
                    Unlimited templates
                  </li>
                  <li className="flex items-center gap-3 font-bold text-white">
                    <div className="flex h-5 w-5 items-center justify-center rounded-full bg-white text-primary">
                      <Check className="h-3.5 w-3.5" />
                    </div>
                    Priority support
                  </li>
                  <li className="flex items-center gap-3 font-bold text-white">
                    <div className="flex h-5 w-5 items-center justify-center rounded-full bg-white text-primary">
                      <Check className="h-3.5 w-3.5" />
                    </div>
                    Unlimited projects
                  </li>
                  <li className="flex items-center gap-3 font-bold text-white">
                    <div className="flex h-5 w-5 items-center justify-center rounded-full bg-white text-primary">
                      <Check className="h-3.5 w-3.5" />
                    </div>
                    Custom branding
                  </li>
                </ul>
              </div>
              <div className="card-actions">
                <button type="button" className="btn btn-block h-14 rounded-full border-white bg-white text-base font-bold text-primary shadow-xl hover:border-base-200 hover:bg-base-200">
                  Start Pro Trial
                </button>
              </div>
            </div>
          </div>

          <div className="card h-full border border-base-200 bg-base-200 shadow-sm">
            <div className="card-body justify-between p-10">
              <div>
                <h3 className="card-title mb-2 text-2xl font-bold tracking-tight text-slate-900">Enterprise</h3>
                <p className="mb-8 text-sm font-semibold text-base-content/60">For teams and businesses</p>
                <div className="mb-8">
                  <span className="text-5xl font-bold tracking-tight text-slate-900">$99</span>
                  <span className="text-sm font-semibold text-base-content/60">/month</span>
                </div>
                <ul className="mb-10 space-y-4 text-[15px]">
                  <li className="flex items-center gap-3 font-bold text-slate-700">
                    <Check className="h-5 w-5 text-success" />
                    Everything in Pro
                  </li>
                  <li className="flex items-center gap-3 font-bold text-slate-700">
                    <Check className="h-5 w-5 text-success" />
                    Team collaboration
                  </li>
                  <li className="flex items-center gap-3 font-bold text-slate-700">
                    <Check className="h-5 w-5 text-success" />
                    Custom integrations
                  </li>
                  <li className="flex items-center gap-3 font-bold text-slate-700">
                    <Check className="h-5 w-5 text-success" />
                    Dedicated support
                  </li>
                  <li className="flex items-center gap-3 font-bold text-slate-700">
                    <Check className="h-5 w-5 text-success" />
                    SLA Guarantee
                  </li>
                </ul>
              </div>
              <div className="card-actions">
                <button type="button" className="btn btn-primary btn-block h-12 rounded-full font-bold">
                  Contact Sales
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
