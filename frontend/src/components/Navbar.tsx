"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCartStore } from "@/store/cartStore";
import { useState, useEffect, useRef } from "react";

type SearchResult = {
  id: string;
  name: string;
  price: number;
  image: string;
};

export default function Navbar() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const totalItems = useCartStore((state) => state.getTotalItems());

  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const searchRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Cerrar búsqueda al hacer clic fuera
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchOpen(false);
        setSearchQuery("");
        setResults([]);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Focus en el input al abrir
  useEffect(() => {
    if (searchOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [searchOpen]);

  // Buscar productos mientras escribe
  useEffect(() => {
    if (!searchQuery.trim()) {
      setResults([]);
      return;
    }

    const timeout = setTimeout(async () => {
      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/productos?search=${encodeURIComponent(searchQuery.trim())}`
        );
        if (res.ok) {
          const data = await res.json();
          setResults(data);
        }
      } catch {
        setResults([]);
      }
    }, 300);

    return () => clearTimeout(timeout);
  }, [searchQuery]);

  function handleResultClick(id: string) {
    setSearchOpen(false);
    setSearchQuery("");
    setResults([]);
    router.push(`/producto/${id}`);
  }

  return (
    <header>
      {/* Banner superior como barra de título de Windows */}
      <div
        className="text-white text-center py-2 text-sm font-bold tracking-wide"
        style={{
          background: "linear-gradient(180deg, #0A75FF 0%, #0054E3 40%, #0043B8 100%)",
        }}
      >
        Fast Shipping 48 - 72h
      </div>

      {/* Barra de navegación como menú de Windows */}
      <nav className="bg-[#ECE9D8] border-b border-[#ACA899] px-4 py-2">
        <div className="flex items-center justify-between max-w-6xl mx-auto w-full">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <img
              src="/logoGestrella.png"
              alt="GUTZDEPT"
              className="h-12 w-auto"
            />
            <span className="font-bold text-lg hidden md:block">GUTZDEPT</span>
          </Link>

          {/* Links estilo menú Windows */}
          <div className="flex items-center gap-1">
            <Link
              href="/"
              className="px-4 py-1 hover:bg-[#316AC5] hover:text-white transition-colors rounded-sm text-sm"
            >
              Shop
            </Link>
            <Link
              href="/archive"
              className="px-4 py-1 hover:bg-[#316AC5] hover:text-white transition-colors rounded-sm text-sm"
            >
              Archive
            </Link>
            <Link
              href="/about"
              className="px-4 py-1 hover:bg-[#316AC5] hover:text-white transition-colors rounded-sm text-sm"
            >
              About
            </Link>
            <Link
              href="/contacto"
              className="px-4 py-1 hover:bg-[#316AC5] hover:text-white transition-colors rounded-sm text-sm"
            >
              Contact
            </Link>

            {/* Búsqueda */}
            <div className="relative ml-2" ref={searchRef}>
              {searchOpen ? (
                <div className="flex items-center gap-1">
                  <input
                    ref={inputRef}
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search..."
                    className="w-40 px-2 py-1 text-sm bg-white border border-[#ACA899] outline-none focus:border-[#316AC5]"
                  />
                  <button
                    onClick={() => {
                      setSearchOpen(false);
                      setSearchQuery("");
                      setResults([]);
                    }}
                    className="px-2 py-1 text-sm bg-[#D4D0C8] border border-[#ACA899] rounded-sm hover:bg-[#316AC5] hover:text-white transition-colors"
                  >
                    ✕
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setSearchOpen(true)}
                  className="px-3 py-1 bg-[#D4D0C8] border border-[#ACA899] rounded-sm hover:bg-[#316AC5] hover:text-white transition-colors text-sm"
                >
                  🔍
                </button>
              )}

              {/* Resultados */}
              {searchOpen && searchQuery.trim() && (
                <div className="absolute right-0 top-full mt-1 w-64 bg-white border border-[#ACA899] shadow-lg z-50">
                  {results.length > 0 ? (
                    results.map((product) => (
                      <button
                        key={product.id}
                        onClick={() => handleResultClick(product.id)}
                        className="w-full flex items-center gap-3 px-3 py-2 hover:bg-[#316AC5] hover:text-white transition-colors text-left"
                      >
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-10 h-10 object-contain bg-gray-50 flex-shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="text-sm font-bold truncate">{product.name}</p>
                          <p className="text-xs">{product.price.toFixed(2)} €</p>
                        </div>
                      </button>
                    ))
                  ) : (
                    <p className="px-3 py-3 text-sm text-gray-500 text-center">
                      No results found
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* Carrito */}
            <Link href="/carrito" className="relative ml-2 px-3 py-1 bg-[#D4D0C8] border border-[#ACA899] rounded-sm hover:bg-[#316AC5] hover:text-white transition-colors">
              <span className="text-sm">🛒 Cart</span>
              {mounted && totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
}