import React, { useState } from "react";

type Product = {
  id: string;
  title: string;
  brand: string;
  price: number;
  image: string;
  specs: string[];
};

const PRODUCTS: Product[] = [
  {
    id: "lap-1",
    title: "HP Pavilion 15",
    brand: "HP",
    price: 1499,
    image: "/images/laptop-1.jpg",
    specs: ["Intel i7", "16GB RAM", "512GB SSD", "RTX 4060"],
  },
  {
    id: "lap-2",
    title: "Lenovo Yoga 5",
    brand: "Lenovo",
    price: 1199,
    image: "/images/laptop-2.jpg",
    specs: ["M2", "16GB Unified", "256GB SSD", "Fanless"],
  },
  {
    id: "lap-3",
    title: "ASUS VivoBook 14",
    brand: "ASUS",
    price: 1899,
    image: "/images/laptop-3.jpg",
    specs: ["Ryzen 9", "32GB RAM", "1TB NVMe", "RTX 4080"],
  },
  {
    id: "lap-4",
    title: "Lenovo Legion 7",
    brand: "Lenovo",
    price: 899,
    image: "/images/laptop-4.jpg",
    specs: ["i5", "8GB RAM", "256GB SSD", "Integrated GPU"],
  },
];

const Badge: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span className="inline-block px-2 py-1 text-xs font-medium rounded-full border text-gray-700">
    {children}
  </span>
);

const Header: React.FC<{ onOpenCart: () => void; cartCount: number }> = ({
  onOpenCart,
  cartCount,
}) => {
  return (
    <header className="w-full bg-white/80 backdrop-blur sticky top-0 z-40 border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-4">
            <div className="text-2xl font-extrabold text-gray-900">E-LAP</div>
            <nav className="hidden md:flex gap-4 text-sm text-gray-700">
              <a className="hover:text-sky-600" href="#">
                Laptops
              </a>
              <a className="hover:text-sky-600" href="#">
                Brands
              </a>
              <a className="hover:text-sky-600" href="#">
                Deals
              </a>
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:block">
              <input
                className="w-52 px-3 py-2 border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-sky-400 text-gray-900 placeholder-gray-500"
                placeholder="Search laptops..."
              />
            </div>

            <button
              onClick={onOpenCart}
              className="relative inline-flex items-center gap-2 px-4 py-2 bg-sky-600 text-white rounded-md shadow hover:bg-sky-700 focus:ring-2 focus:ring-sky-500"
            >
              Cart
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
const ProductCard: React.FC<{
  product: Product;
  onAdd: (p: Product) => void;
}> = ({ product, onAdd }) => {
  return (
    <article className="bg-white border rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col">
      <div className="aspect-w-16 aspect-h-10 bg-gray-50 flex items-center justify-center">
        <img
          src={product.image}
          alt={product.title}
          className="object-contain h-40"
        />
      </div>

      <div className="p-4 flex-1 flex flex-col">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-gray-900">
            {product.title}
          </h3>
          <Badge>{product.brand}</Badge>
        </div>

        <p className="text-xs text-gray-700 mt-2 flex-1">
          {product.specs.join(" • ")}
        </p>

        <div className="mt-4 flex items-center justify-between">
          <div>
            <div className="text-lg font-bold text-gray-900">
              ${product.price.toFixed(0)}
            </div>
            <div className="text-xs text-gray-600">incl. VAT</div>
          </div>
          <button
            onClick={() => onAdd(product)}
            className="px-3 py-2 bg-sky-600 text-white rounded-md text-sm hover:bg-sky-700 focus:ring-2 focus:ring-sky-500"
          >
            Add
          </button>
        </div>
      </div>
    </article>
  );
};

const ProductGrid: React.FC<{ onAdd: (p: Product) => void }> = ({ onAdd }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {PRODUCTS.map((p) => (
        <ProductCard key={p.id} product={p} onAdd={onAdd} />
      ))}
    </div>
  );
};

const CartDrawer: React.FC<{
  open: boolean;
  items: Product[];
  onClose: () => void;
}> = ({ open, items, onClose }) => {
  return (
    <div
      aria-hidden={!open}
      className={`fixed inset-0 z-50 transition-opacity ${
        open ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
    >
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <aside
        className={`absolute right-0 top-0 h-full w-full sm:w-96 bg-white shadow-xl p-6 transform transition-transform ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-gray-900">Your Cart</h2>
          <button onClick={onClose} className="text-gray-600">
            Close
          </button>
        </div>

        <div className="mt-4 space-y-4 h-[60%] overflow-auto">
          {items.length === 0 ? (
            <div className="text-sm text-gray-700">Your cart is empty.</div>
          ) : (
            items.map((it, i) => (
              <div key={i} className="flex items-center gap-3 border-b pb-3">
                <img
                  src={it.image}
                  alt={it.title}
                  className="w-14 h-10 object-contain"
                />
                <div className="flex-1">
                  <div className="text-sm font-medium text-gray-900">
                    {it.title}
                  </div>
                  <div className="text-xs text-gray-600">${it.price}</div>
                </div>
                <div className="text-sm font-semibold text-gray-900">1x</div>
              </div>
            ))
          )}
        </div>

        <div className="mt-4 border-t pt-4">
          <div className="flex items-center justify-between text-sm text-gray-700">
            <span>Subtotal</span>
            <span>${items.reduce((s, it) => s + it.price, 0).toFixed(0)}</span>
          </div>

          <button className="mt-4 w-full py-2 bg-green-600 text-white rounded-md hover:bg-green-700 focus:ring-2 focus:ring-green-500">
            Checkout
          </button>
        </div>
      </aside>
    </div>
  );
};

const Footer: React.FC = () => (
  <footer className="mt-12 py-8 border-t">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-sm text-gray-700 flex flex-col md:flex-row justify-between gap-4">
      <div>
        © {new Date().getFullYear()} E‑LAP — Built with Next.js & Tailwind
      </div>
      <div className="flex gap-4">
        <a className="hover:text-sky-600" href="#">
          Privacy
        </a>
        <a className="hover:text-sky-600" href="#">
          Terms
        </a>
        <a className="hover:text-sky-600" href="#">
          Contact
        </a>
      </div>
    </div>
  </footer>
);

export default function HomePage() {
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<Product[]>([]);

  function handleAdd(product: Product) {
    setCartItems((s) => [...s, product]);
    setCartOpen(true);
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        onOpenCart={() => setCartOpen(true)}
        cartCount={cartItems.length}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <section className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <aside className="lg:col-span-1">
            <div className="sticky top-24 space-y-4">
              <div className="bg-white border rounded-lg p-4">
                <h4 className="font-semibold text-gray-900">Filters</h4>
                <div className="mt-3 text-sm text-gray-700 space-y-2">
                  <label className="flex items-center gap-2">
                    <input type="checkbox" /> Gaming
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" /> Ultrabook
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" /> Workstation
                  </label>
                </div>
              </div>

              <div className="bg-white border rounded-lg p-4">
                <h4 className="font-semibold text-gray-900">Brands</h4>
                <div className="mt-3 text-sm text-gray-700 space-y-2">
                  <button className="px-2 py-1 border rounded text-xs text-gray-700 hover:bg-gray-100">
                    Lenovo
                  </button>
                  <button className="px-2 py-1 border rounded text-xs text-gray-700 hover:bg-gray-100">
                    ASUS
                  </button>
                </div>
              </div>
            </div>
          </aside>

          <section className="lg:col-span-3">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Laptops</h1>
                <p className="text-sm text-gray-700">
                  Top picks for every use — gaming, productivity, and travel.
                </p>
              </div>

              <div className="flex items-center gap-3">
                <select className="border rounded px-3 py-2 text-sm text-gray-900">
                  <option>Sort: Popular</option>
                  <option>Price: Low to High</option>
                </select>
                <div className="text-sm text-gray-700">
                  Showing {PRODUCTS.length} results
                </div>
              </div>
            </div>

            <ProductGrid onAdd={handleAdd} />

            <div className="mt-8 flex items-center justify-center gap-3">
              <button className="px-3 py-1 border rounded text-gray-700 hover:bg-gray-100">
                Prev
              </button>
              <button className="px-3 py-1 border rounded bg-white text-gray-900">
                1
              </button>
              <button className="px-3 py-1 border rounded text-gray-700 hover:bg-gray-100">
                Next
              </button>
            </div>
          </section>
        </section>

        <Footer />
      </main>

      <CartDrawer
        open={cartOpen}
        items={cartItems}
        onClose={() => setCartOpen(false)}
      />
    </div>
  );
}
