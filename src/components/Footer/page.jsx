import { Facebook, Linkedin, Twitter } from "lucide-react";

const Footer = () => {
  return (
    <footer id="footer" className="footer block border-b border-white/10 bg-slate-900 px-6 py-20 text-slate-400">
      <div className="section-container mb-12 grid grid-cols-1 gap-12 border-b border-white/10 pb-12 md:grid-cols-12">
        <div className="flex flex-col gap-6 md:col-span-4 lg:col-span-5">
          <div className="flex items-center gap-1">
            <span className="text-3xl font-bold tracking-tight text-white">Digi</span>
            <span className="text-3xl font-bold tracking-tight text-primary">Tools</span>
          </div>
          <p className="max-w-xs text-sm leading-relaxed font-medium">
            Premium digital tools for creators, professionals, and businesses. Work smarter
            with our suite of powerful tools.
          </p>
        </div>

        <div className="flex flex-col gap-6 md:col-span-2 lg:col-span-2">
          <h4 className="text-sm font-bold uppercase tracking-wider text-white">Product</h4>
          <div className="flex flex-col gap-4 text-sm font-medium">
            <a href="#products" className="link link-hover hover:text-primary">products</a>
            <a href="#pricing" className="link link-hover hover:text-primary">pricing</a>
            <a href="#steps" className="link link-hover hover:text-primary">steps</a>
            <a href="#workflow" className="link link-hover hover:text-primary">workflow</a>
          </div>
        </div>

        <div className="flex flex-col gap-6 md:col-span-2 lg:col-span-2">
          <h4 className="text-sm font-bold uppercase tracking-wider text-white">Company</h4>
          <div className="flex flex-col gap-4 text-sm font-medium">
            <a href="#home" className="link link-hover hover:text-primary">about</a>
            <a href="#products" className="link link-hover hover:text-primary">catalog</a>
            <a href="#pricing" className="link link-hover hover:text-primary">plans</a>
            <a href="#footer" className="link link-hover hover:text-primary">press</a>
          </div>
        </div>

        <div className="flex flex-col gap-6 md:col-span-4 lg:col-span-3">
          <h4 className="text-sm font-bold uppercase tracking-wider text-white">Resources</h4>
          <div className="mb-2 flex flex-col gap-4 text-sm font-medium">
            <a href="#products" className="link link-hover hover:text-primary">documentation</a>
            <a href="#steps" className="link link-hover hover:text-primary">help center</a>
            <a href="#workflow" className="link link-hover hover:text-primary">community</a>
            <a href="#footer" className="link link-hover hover:text-primary">contact</a>
          </div>
          <h4 className="mt-2 text-sm font-bold uppercase tracking-wider text-white">Social</h4>
          <div className="flex gap-4">
            <button type="button" aria-label="visit our facebook page" className="btn btn-circle btn-sm border-none bg-white text-lg hover:bg-primary hover:text-white">
              <Facebook className="h-4 w-4" />
            </button>
            <button type="button" aria-label="visit our linkedin page" className="btn btn-circle btn-sm border-none bg-white hover:bg-primary hover:text-white">
              <Linkedin className="h-4 w-4" />
            </button>
            <button type="button" aria-label="visit our twitter page" className="btn btn-circle btn-sm border-none bg-white hover:bg-primary hover:text-white">
              <Twitter className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="section-container flex flex-col items-center justify-between gap-6 sm:flex-row">
        <p className="text-[13px] font-medium">copyright 2026 DigiTools. all rights reserved.</p>
        <div className="flex gap-8 text-[13px] font-medium">
          <a className="link link-hover hover:text-primary">Privacy Policy</a>
          <a className="link link-hover hover:text-primary">Terms of Service</a>
          <a className="link link-hover hover:text-primary">Cookies</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
