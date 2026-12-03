import { useEffect, useMemo, useState } from "react";

const NewProduct = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("featured");
  const [cartCount, setCartCount] = useState(0);
  const [isDark, setIsDark] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    fetch("https://dummyjson.com/products?limit=30", { signal: controller.signal })
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Products could not be loaded (${response.status}).`);
        }
        return response.json();
      })
      .then((data) => {
        if (!Array.isArray(data.products)) {
          throw new Error("The product list is unavailable. Please try again.");
        }
        setProducts(data.products);
        setError("");
      })
      .catch((requestError) => {
        if (requestError.name !== "AbortError") {
          setError(requestError.message || "Something went wrong while loading products.");
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      });
    return () => controller.abort();
  }, [retryCount]);

  const categories = useMemo(
    () => [...new Set(products.map((product) => product.category))],
    [products],
  );

  const visibleProducts = useMemo(() => {
    const filtered = products.filter((product) => {
      const matchesSearch = product.title.toLowerCase().includes(search.trim().toLowerCase());
      return matchesSearch && (!category || product.category === category);
    });

    if (sort === "price-low") return [...filtered].sort((a, b) => a.price - b.price);
    if (sort === "price-high") return [...filtered].sort((a, b) => b.price - a.price);
    if (sort === "rating") return [...filtered].sort((a, b) => b.rating - a.rating);
    return filtered;
  }, [products, search, category, sort]);

  const featuredProducts = products.slice(0, 3);

  return (
    <div className={isDark ? "dark" : ""}>
      <div className="min-h-screen bg-slate-100 text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
        <header className="bg-[#131921] text-white">
          <div className="mx-auto flex max-w-[1440px] flex-wrap items-center gap-4 px-4 py-3 lg:flex-nowrap lg:px-8">
            <a href="#" className="flex shrink-0 items-center gap-2 rounded-sm px-1 py-1" aria-label="Shopwise home">
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-amber-400 text-xl font-black text-slate-900">s</span>
              <span className="text-xl font-extrabold tracking-tight">shopwise<span className="text-amber-400">.</span></span>
            </a>

            <div className="hidden shrink-0 items-center gap-2 text-xs text-slate-300 md:flex">
              <span className="text-lg">⌖</span>
              <span>Deliver to<br /><strong className="text-sm text-white">Your location</strong></span>
            </div>

            <form
              className="order-3 flex h-11 w-full overflow-hidden rounded-lg bg-white text-slate-800 shadow-sm lg:order-none lg:flex-1"
              onSubmit={(event) => event.preventDefault()}
              role="search"
            >
              <label className="sr-only" htmlFor="product-search">Search products</label>
              <select
                value={category}
                onChange={(event) => setCategory(event.target.value)}
                className="hidden max-w-36 border-r border-slate-200 bg-slate-100 px-3 text-xs capitalize outline-none sm:block"
                aria-label="Search category"
              >
                <option value="">All departments</option>
                {categories.map((item) => <option value={item} key={item}>{item.replaceAll("-", " ")}</option>)}
              </select>
              <input
                id="product-search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search Shopwise"
                className="min-w-0 flex-1 px-4 text-sm outline-none placeholder:text-slate-400"
              />
              <button className="grid w-12 shrink-0 place-items-center bg-amber-400 text-xl text-slate-900 transition hover:bg-amber-300" aria-label="Search">
                ⌕
              </button>
            </form>

            <button
              onClick={() => setIsDark((current) => !current)}
              className="hidden rounded-md px-2 py-2 text-xs font-medium text-slate-200 transition hover:bg-white/10 sm:block"
              aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
            >
              {isDark ? "☀ Light" : "☾ Theme"}
            </button>
            <button className="hidden text-left text-xs leading-tight sm:block">
              Hello, sign in<br /><strong className="text-sm">Account & Lists</strong>
            </button>
            <button className="relative flex items-center gap-2 rounded-md px-2 py-1 hover:bg-white/10" aria-label={`Cart with ${cartCount} items`}>
              <span className="relative text-3xl">🛒<span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-amber-400 px-1 text-xs font-bold text-slate-900">{cartCount}</span></span>
              <strong className="hidden self-end text-sm sm:block">Cart</strong>
            </button>
          </div>
          <nav className="bg-[#232f3e]">
            <div className="mx-auto flex max-w-[1440px] items-center gap-1 overflow-x-auto px-4 py-2 text-sm lg:px-8">
              <a href="#products" className="shrink-0 rounded px-3 py-1.5 font-semibold hover:bg-white/10">☰ All</a>
              <a href="#products" className="shrink-0 rounded px-3 py-1.5 hover:bg-white/10">Today's deals</a>
              <a href="#products" className="shrink-0 rounded px-3 py-1.5 hover:bg-white/10">Best sellers</a>
              <a href="#products" className="shrink-0 rounded px-3 py-1.5 hover:bg-white/10">New arrivals</a>
              <a href="#benefits" className="shrink-0 rounded px-3 py-1.5 hover:bg-white/10">Customer service</a>
              <span className="ml-auto hidden shrink-0 font-semibold text-amber-300 md:block">Big savings. Everyday.</span>
            </div>
          </nav>
        </header>

        <main className="mx-auto max-w-[1440px] px-4 pb-12 lg:px-8">
          <section className="relative mt-5 overflow-hidden rounded-2xl bg-gradient-to-br from-amber-100 via-orange-50 to-rose-100 px-6 py-10 sm:px-10 sm:py-14 lg:px-16">
            <div className="relative z-10 max-w-xl">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-orange-700">The season's best picks</p>
              <h1 className="text-4xl font-black leading-tight tracking-tight text-slate-900 sm:text-5xl">Find your next<br />favorite thing.</h1>
              <p className="mt-4 max-w-md text-sm leading-6 text-slate-600 sm:text-base">Good finds, great prices, and a little something for every day. Start exploring our customer favorites.</p>
              <a href="#products" className="mt-7 inline-flex items-center gap-2 rounded-lg bg-slate-900 px-5 py-3 text-sm font-bold text-white shadow-lg transition hover:bg-slate-700">
                Shop the collection <span aria-hidden="true">→</span>
              </a>
            </div>
            <div className="pointer-events-none absolute -right-10 -top-16 h-64 w-64 rounded-full bg-orange-200/60 sm:right-6 sm:top-2 sm:h-80 sm:w-80" />
            <div className="pointer-events-none absolute -bottom-28 right-24 h-64 w-64 rounded-full bg-rose-200/60 sm:bottom-[-120px] sm:right-64 sm:h-80 sm:w-80" />
            <div className="absolute bottom-4 right-5 z-10 hidden h-48 w-[42%] items-end justify-center gap-3 sm:flex md:right-14 md:h-64">
              {featuredProducts.map((product, index) => (
                <div
                  key={product.id}
                  className={`grid h-[80%] w-[30%] place-items-center rounded-2xl border border-white/80 bg-white/80 p-3 shadow-xl backdrop-blur transition-transform ${index === 1 ? "h-full -translate-y-3 rotate-2" : index === 0 ? "-rotate-6" : "rotate-6"}`}
                >
                  <img src={product.thumbnail} alt="" className="h-full w-full object-contain mix-blend-multiply" />
                </div>
              ))}
            </div>
            <div className="absolute bottom-5 right-5 z-10 rounded-full bg-white/80 px-3 py-1 text-xs font-bold text-slate-700 sm:hidden">Shop everyday favorites</div>
          </section>

          <section id="benefits" className="mt-5 grid grid-cols-1 gap-3 rounded-xl bg-white p-4 shadow-sm dark:bg-slate-900 sm:grid-cols-3 sm:p-5">
            {[
              ["↗", "Everyday value", "Great finds at prices you'll love"],
              ["◇", "Easy returns", "Shop confidently, stress-free"],
              ["♡", "Made for you", "Discover something new every day"],
            ].map(([icon, title, description]) => (
              <div key={title} className="flex items-center gap-3 px-2 py-1 sm:justify-center sm:border-r sm:border-slate-100 last:border-r-0 dark:sm:border-slate-800">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-amber-50 text-lg text-orange-600 dark:bg-slate-800">{icon}</span>
                <div><p className="text-sm font-bold">{title}</p><p className="text-xs text-slate-500 dark:text-slate-400">{description}</p></div>
              </div>
            ))}
          </section>

          <section id="products" className="mt-9 scroll-mt-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-orange-600">Handpicked for you</p>
                <h2 className="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl">Explore popular finds</h2>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Browse the latest picks across our favorite departments.</p>
              </div>
              <label className="flex items-center gap-2 self-start text-sm text-slate-500 sm:self-auto">
                Sort by
                <select value={sort} onChange={(event) => setSort(event.target.value)} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 outline-none focus:border-orange-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
                  <option value="featured">Featured</option>
                  <option value="price-low">Price: low to high</option>
                  <option value="price-high">Price: high to low</option>
                  <option value="rating">Top rated</option>
                </select>
              </label>
            </div>

            <div className="mt-5 flex gap-2 overflow-x-auto pb-2">
              <button onClick={() => setCategory("")} className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition ${category === "" ? "bg-slate-900 text-white dark:bg-amber-400 dark:text-slate-900" : "bg-white text-slate-600 hover:bg-slate-200 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"}`}>All finds</button>
              {categories.map((item) => (
                <button key={item} onClick={() => setCategory(item)} className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold capitalize transition ${category === item ? "bg-slate-900 text-white dark:bg-amber-400 dark:text-slate-900" : "bg-white text-slate-600 hover:bg-slate-200 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"}`}>
                  {item.replaceAll("-", " ")}
                </button>
              ))}
            </div>

            <div className="mb-3 mt-4 flex items-center justify-between text-sm text-slate-500 dark:text-slate-400">
              <p>{isLoading ? "Finding the good stuff…" : `${visibleProducts.length} ${visibleProducts.length === 1 ? "item" : "items"}${search || category ? " found" : ""}`}</p>
              {(search || category) && <button onClick={() => { setSearch(""); setCategory(""); }} className="font-semibold text-orange-700 hover:underline dark:text-amber-400">Clear filters</button>}
            </div>

            {error && (
              <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-5 text-sm text-red-800 dark:border-red-900 dark:bg-red-950 dark:text-red-200">
                <p className="font-bold">We couldn't load the products.</p>
                <p className="mt-1">{error}</p>
                <button onClick={() => { setError(""); setIsLoading(true); setRetryCount((count) => count + 1); }} className="mt-3 rounded-lg bg-red-700 px-4 py-2 font-semibold text-white hover:bg-red-800">Try again</button>
              </div>
            )}

            {isLoading && !error && (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                {Array.from({ length: 10 }, (_, index) => <div key={index} className="h-72 animate-pulse rounded-xl bg-white dark:bg-slate-900" />)}
              </div>
            )}

            {!isLoading && !error && visibleProducts.length > 0 && (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5">
                {visibleProducts.map((product) => (
                  <article key={product.id} className="group flex min-w-0 flex-col overflow-hidden rounded-xl bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg dark:bg-slate-900">
                    <div className="relative flex h-40 items-center justify-center bg-slate-50 p-4 sm:h-52 dark:bg-slate-800/60">
                      <span className="absolute left-3 top-3 rounded-full bg-white px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-slate-600 shadow-sm dark:bg-slate-900 dark:text-slate-300">Popular</span>
                      <img src={product.thumbnail} alt={product.title} loading="lazy" className="h-full w-full object-contain mix-blend-multiply transition duration-300 group-hover:scale-105 dark:mix-blend-normal" />
                    </div>
                    <div className="flex flex-1 flex-col p-3 sm:p-4">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-orange-700 dark:text-amber-400">{product.category.replaceAll("-", " ")}</p>
                      <h3 className="mt-1 line-clamp-2 min-h-10 text-sm font-semibold leading-5 text-slate-800 dark:text-slate-100">{product.title}</h3>
                      <p className="mt-2 flex items-center gap-1 text-xs text-amber-500" aria-label={`${product.rating} out of 5 stars`}>
                        <span aria-hidden="true">★★★★★</span><span className="text-slate-500 dark:text-slate-400">{product.rating}</span>
                      </p>
                      <div className="mt-auto flex items-end justify-between gap-2 pt-3">
                        <div>
                          <p className="text-lg font-extrabold text-slate-900 dark:text-white">${product.price.toFixed(2)}</p>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400">FREE delivery</p>
                        </div>
                        <button onClick={() => setCartCount((count) => count + 1)} className="rounded-full bg-amber-400 px-3 py-2 text-xs font-bold text-slate-900 transition hover:bg-amber-300 active:scale-95" aria-label={`Add ${product.title} to cart`}>Add +</button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}

            {!isLoading && !error && visibleProducts.length === 0 && (
              <div className="rounded-xl bg-white px-6 py-16 text-center dark:bg-slate-900">
                <p className="text-4xl" aria-hidden="true">⌕</p>
                <h3 className="mt-3 text-lg font-bold">No finds just yet</h3>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Try another search or choose a different department.</p>
                <button onClick={() => { setSearch(""); setCategory(""); }} className="mt-4 font-semibold text-orange-700 hover:underline dark:text-amber-400">Show all products</button>
              </div>
            )}
          </section>
        </main>

        <footer className="bg-[#131921] px-4 py-8 text-center text-xs text-slate-400">
          <a href="#" className="font-bold text-white">shopwise<span className="text-amber-400">.</span></a>
          <p className="mt-2">Discover more of what you love.</p>
        </footer>
      </div>
    </div>
  );
};

export default NewProduct;