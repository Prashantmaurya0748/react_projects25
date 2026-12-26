import React from "react";
import { useEffect, useState } from "react";
import axios from "axios";

const ScrollIndicators = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [scrollPercentage, setScrollPercentage] = useState(0);

  let fetchData = async () => {
    try {
      setLoading(true);
      let responce = await axios.get(
        "https://dummyjson.com/products?limit=100",
      );
      setData(responce.data.products);
      setLoading(false);
    } catch (e) {
      console.log(e);
    }
  };
  let handleScrollPercentage = () => {
    const howMuchScrolled =
      document.body.scrollTop || document.documentElement.scrollTop;

    const height =
      document.documentElement.scrollHeight -
      document.documentElement.clientHeight;

    setScrollPercentage(height > 0 ? (howMuchScrolled / height) * 100 : 0);
  };
  useEffect(() => {
    fetchData();
  }, []);
  useEffect(() => {
    window.addEventListener("scroll", handleScrollPercentage);

    return () => {
      window.removeEventListener("scroll", handleScrollPercentage);
    };
  }, []);
  return (
    <div className="min-h-screen w-full bg-slate-950 pb-16 text-slate-100">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-700/80 bg-slate-950/95 shadow-lg backdrop-blur">
        <h1 className="py-5 text-center text-2xl font-bold tracking-wide text-white sm:text-3xl">
          Custom Scroll Indicators
        </h1>
        <div className="h-2 w-full bg-slate-800">
          <div
            className="h-full origin-left bg-linear-to-r from-cyan-400 via-blue-500 to-violet-500 transition-[width] duration-75"
            style={{ width: `${scrollPercentage}%` }}
          />
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-5 pt-28">
        {loading ? (
          <p className="text-center text-slate-400">Loading products...</p>
        ) : (
          <div className="grid gap-3">
            {data.map((val) => (
              <article
                key={val.id}
                className="rounded-xl border border-slate-800 bg-slate-900 px-5 py-4 text-base shadow-md transition duration-200 hover:-translate-y-0.5 hover:border-cyan-500/50 hover:bg-slate-800"
              >
                {val.title}
              </article>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default ScrollIndicators;
