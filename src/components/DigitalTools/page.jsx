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
import { products } from "../../data/products";

const productIcons = {
  "file-text": FileText,
  image: Image,
  palette: Palette,
  "pen-tool": PenTool,
  smartphone: Smartphone,
  zap: Zap,
};

const DigitalTools = ({ cartItems, setCartItems }) => {
  const [activeTab, setActiveTab] = useState("products");

  const handleAddToCart = (product) => {
    let isAdded = false;

    setCartItems((currentItems) => {
      isAdded = currentItems.some((item) => item.id === product.id);
      return isAdded ? currentItems : [...currentItems, product];
    });

    if (isAdded) {
      toast.info(`${product.name} is already in your cart.`);
      return;
    }

    toast.success(`${product.name} added to cart!`);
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
                type="button"
                onClick={() => setActiveTab("products")}
                aria-pressed={activeTab === "products"}
                className={`btn h-12 rounded-full border-none px-8 font-bold ${activeTab === "products" ? "btn-primary shadow-md" : "btn-ghost text-base-content"}`}
              >
                Products
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("cart")}
                aria-pressed={activeTab === "cart"}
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
              const Icon = productIcons[product.iconKey];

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
                        type="button"
                        onClick={() => handleAddToCart(product)}
                        disabled={isAdded}
                        aria-label={isAdded ? `${product.name} is already in the cart` : `add ${product.name} to cart`}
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
