import { useState } from "react";
import {
  Check,
  FileText,
  Image,
  Palette,
  PenTool,
  Smartphone,
  Zap,
} from "lucide-react";
import { toast } from "react-toastify";
import Cart from "../Cart/page";

const products = [
  {
    id: 1,
    name: "AI Writing Pro",
    desc: "Generate high-quality content 10x faster with our advanced AI writing assistant.",
    price: 29,
    tag: "Best Seller",
    tagColor: "badge-warning bg-yellow-100 text-yellow-800 border-none",
    icon: PenTool,
    features: ["Unlimited generations", "All writing templates", "Premium support"],
  },
  {
    id: 2,
    name: "Design Templates Pack",
    desc: "10,000+ premium design templates for social media, presentations, and web.",
    price: 49,
    tag: "Popular",
    tagColor: "badge-error bg-orange-100 text-orange-800 border-none",
    icon: Palette,
    features: ["10,000+ templates", "Weekly updates", "Commercial license"],
  },
  {
    id: 3,
    name: "Premium Stock Assets",
    desc: "Exclusive collection of high-res photos, vectors, and video footage.",
    price: 99,
    tag: "-20%",
    tagColor: "badge-success bg-green-100 text-green-800 border-none",
    icon: Image,
    features: ["1M+ assets", "4K Video clips", "Custom requests"],
  },
  {
    id: 4,
    name: "Automation Toolkit",
    desc: "Connect your favorite apps and automate repetitive tasks painlessly.",
    price: 39,
    tag: "Update",
    tagColor: "badge-primary bg-purple-100 text-purple-800 border-none",
    icon: Zap,
    features: ["500+ integrations", "Multi-step zaps", "Custom API access"],
  },
  {
    id: 5,
    name: "Resume Builder Pro",
    desc: "Create professional resumes that beat applicant tracking systems.",
    price: 19,
    tag: "New",
    tagColor: "badge-info bg-blue-100 text-blue-800 border-none",
    icon: FileText,
    features: ["ATS-friendly", "Custom design", "Export to PDF/Word"],
  },
  {
    id: 6,
    name: "Social Media Content Kit",
    desc: "A huge library of ready-to-post graphics and captions for your brand.",
    price: 25,
    tag: "Trending",
    tagColor: "badge-secondary bg-pink-100 text-pink-800 border-none",
    icon: Smartphone,
    features: ["365-day calendar", "Hooks library", "Engagement boosters"],
  },
];

const DigitalTools = ({ cartItems, setCartItems }) => {
  const [activeTab, setActiveTab] = useState("products");

  const handleAddToCart = (product) => {
    if (!cartItems.find((item) => item.id === product.id)) {
      setCartItems([...cartItems, product]);
      toast.success(`${product.name} added to cart!`);
    } else {
      toast.info(`${product.name} is already in your cart.`);
    }
  };

  return (
    <section id="products" className="relative bg-base-100 py-24">
      <div className="section-container">
        <div className="mb-16 text-center">
          <h2 className="mb-6 text-4xl font-bold tracking-tight text-slate-900 lg:text-5xl">
            Premium Digital Tools
          </h2>
          <p className="mx-auto mb-10 max-w-xl text-lg font-semibold text-base-content/70">
            Choose from our curated collection of premium digital products designed
            to boost your productivity and creativity.
          </p>

          <div className="flex items-center justify-center">
            <div className="inline-flex gap-1 rounded-full border border-base-200 bg-transparent p-1.5 shadow-sm">
              <button
                onClick={() => setActiveTab("products")}
                className={`btn h-12 rounded-full border-none px-8 font-bold ${activeTab === "products" ? "btn-primary shadow-md" : "btn-ghost text-base-content"}`}
              >
                Products
              </button>
              <button
                onClick={() => setActiveTab("cart")}
                className={`btn h-12 rounded-full border-none px-8 font-bold ${activeTab === "cart" ? "btn-primary shadow-md" : "btn-ghost text-base-content"}`}
              >
                Cart ({cartItems.length})
              </button>
            </div>
          </div>
        </div>

        {activeTab === "products" ? (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => {
              const isAdded = cartItems.some((item) => item.id === product.id);
              const Icon = product.icon;

              return (
                <div
                  key={product.id}
                  className="card border border-base-200 bg-base-100 shadow-sm transition-all duration-300 hover:shadow-xl"
                >
                  <div className="card-body p-8">
                    <div className="mb-4 flex items-start justify-between">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-base-200">
                        <Icon className="h-7 w-7 text-primary" />
                      </div>
                      {product.tag && (
                        <span className={`badge px-3 py-3 text-[10px] font-bold uppercase tracking-wider shadow-none ${product.tagColor}`}>
                          {product.tag}
                        </span>
                      )}
                    </div>

                    <h3 className="card-title text-xl font-bold text-slate-900">{product.name}</h3>
                    <p className="mb-4 text-sm font-semibold text-base-content/60">{product.desc}</p>

                    <div className="mb-4">
                      <span className="text-4xl font-bold text-slate-900">${product.price}</span>
                      <span className="ml-1 text-sm font-semibold text-base-content/60">/mo</span>
                    </div>

                    <div className="divider my-0"></div>

                    <ul className="my-6 flex-1 space-y-3">
                      {product.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-3 text-[13px] font-bold text-slate-700">
                          <Check className="h-4 w-4 text-success" />
                          {feature}
                        </li>
                      ))}
                    </ul>

                    <div className="card-actions mt-4 justify-end">
                      <button
                        onClick={() => handleAddToCart(product)}
                        disabled={isAdded}
                        className={`btn btn-block rounded-full font-bold shadow-md ${isAdded ? "btn-success text-white" : "btn-primary"}`}
                      >
                        {isAdded ? "Added To Cart" : "Get Now"}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <Cart cartItems={cartItems} setCartItems={setCartItems} />
        )}
      </div>
    </section>
  );
};

export default DigitalTools;
