import React from "react";
import { FiSun, FiMoon, FiSearch, FiX, FiCamera } from "react-icons/fi";

const Navbar = ({ searchQuery, setSearchQuery, theme, toggleTheme, resultCount, totalCount }) => {
  return (
    <header className={`sticky top-0 z-50 backdrop-blur-md transition-colors duration-300 border-b ${
      theme === "dark"
        ? "bg-slate-900/80 border-slate-800 text-white"
        : "bg-white/80 border-slate-200 text-slate-900"
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        
        {/* Brand / Logo */}
        <div className="flex items-center gap-3 shrink-0">
          <div className={`p-2.5 rounded-xl ${
            theme === "dark" ? "bg-amber-500/20 text-amber-400" : "bg-amber-500 text-white"
          } shadow-sm`}>
            <FiCamera className="w-6 h-6" />
          </div>
          <div>
            <h1 className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">
              PhotoHub
            </h1>
            <p className={`text-xs ${theme === "dark" ? "text-slate-400" : "text-slate-500"}`}>
              Explore Gallery
            </p>
          </div>
        </div>

        {/* Search Box */}
        <div className="flex-1 max-w-md mx-2 sm:mx-4">
          <div className={`relative flex items-center rounded-full transition-all duration-200 ${
            theme === "dark"
              ? "bg-slate-800/90 border border-slate-700 text-white focus-within:border-amber-500 focus-within:ring-2 focus-within:ring-amber-500/20"
              : "bg-slate-100 border border-slate-300 text-slate-900 focus-within:border-amber-500 focus-within:ring-2 focus-within:ring-amber-500/20"
          }`}>
            <FiSearch className={`ml-3.5 w-5 h-5 shrink-0 ${
              theme === "dark" ? "text-slate-400" : "text-slate-500"
            }`} />
            
            <input
              type="text"
              placeholder="Search by author..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full py-2 pl-2.5 pr-8 bg-transparent text-sm focus:outline-none placeholder:text-slate-400"
            />

            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className={`p-1 mr-2 rounded-full hover:bg-slate-500/20 transition-colors ${
                  theme === "dark" ? "text-slate-400 hover:text-white" : "text-slate-500 hover:text-slate-900"
                }`}
                title="Clear search"
                aria-label="Clear search"
              >
                <FiX className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Right side: Search stats & Theme toggle */}
        <div className="flex items-center gap-3">
          {searchQuery && (
            <span className={`hidden sm:inline-block px-2.5 py-1 text-xs font-semibold rounded-full ${
              theme === "dark"
                ? "bg-amber-500/20 text-amber-300 border border-amber-500/30"
                : "bg-amber-100 text-amber-800 border border-amber-200"
            }`}>
              {resultCount} / {totalCount} photos
            </span>
          )}

          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            className={`p-2.5 rounded-full transition-all duration-300 border shadow-sm ${
              theme === "dark"
                ? "bg-slate-800 border-slate-700 text-amber-400 hover:bg-slate-700 hover:scale-105"
                : "bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200 hover:scale-105"
            }`}
            title={`Switch to ${theme === "dark" ? "Light" : "Dark"} Mode`}
            aria-label={`Switch to ${theme === "dark" ? "Light" : "Dark"} Mode`}
          >
            {theme === "dark" ? (
              <FiSun className="w-5 h-5 transition-transform duration-300 rotate-0 hover:rotate-45" />
            ) : (
              <FiMoon className="w-5 h-5 transition-transform duration-300 rotate-0 hover:-rotate-12" />
            )}
          </button>
        </div>

      </div>
    </header>
  );
};

export default Navbar;
