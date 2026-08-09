import axios from "axios";
import { useEffect, useState } from "react";
import Loading from "./Loading";
import Prev_Next_btn from "./Prev&Next";
import Navbar from "./Navbar";
import { FiExternalLink, FiSearch, FiX, FiDownload } from "react-icons/fi";

const Img_to_render = () => {
  const [userData, setUserData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setpage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedImg, setSelectedImg] = useState(null);

  // Persistent Theme State
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("photohub_theme") || "dark";
  });

  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";
    setTheme(newTheme);
    localStorage.setItem("photohub_theme", newTheme);
  };

  const GetuserData = async (pg = page) => {
    setLoading(true);

    try {
      const response = await axios.get(
        `https://picsum.photos/v2/list?page=${pg}&limit=28`
      );

      setUserData(response.data);
    } catch (error) {
      console.error("Error fetching images:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    GetuserData(page);
  }, [page]);

  // Filter images based on photographer name
  const filteredData = userData.filter((item) =>
    item.author.toLowerCase().includes(searchQuery.toLowerCase().trim())
  );

  const isDark = theme === "dark";

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${isDark
          ? "bg-slate-950 text-slate-100"
          : "bg-slate-50 text-slate-900"
        }`}
    >
      {/* Navbar */}
      <Navbar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        theme={theme}
        toggleTheme={toggleTheme}
        resultCount={filteredData.length}
        totalCount={userData.length}
      />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 min-h-[calc(100vh-4rem)] flex flex-col justify-between">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-32 gap-4">
            <Loading />

            <p
              className={`text-sm font-medium ${isDark ? "text-slate-400" : "text-slate-600"
                }`}
            >
              Fetching high quality photos...
            </p>
          </div>
        ) : (
          <div>
            {filteredData.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {filteredData.map((ele) => (
                  <div
                    key={ele.id}
                    className={`group relative rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border flex flex-col cursor-pointer ${isDark
                        ? "bg-slate-900 border-slate-800 hover:border-amber-500/50 hover:-translate-y-1"
                        : "bg-white border-slate-200 hover:border-amber-500/50 hover:-translate-y-1"
                      }`}
                    onClick={() => setSelectedImg(ele)}
                  >
                    {/* Image */}
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-800">
                      <img
                        src={ele.download_url}
                        alt={`Photo by ${ele.author}`}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                        <span className="text-xs text-white/90 font-medium flex items-center gap-1.5 bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-full">
                          <FiExternalLink className="w-3.5 h-3.5" />
                          View Photo
                        </span>
                      </div>
                    </div>

                    {/* Card Details */}
                    <div className="p-4 flex items-center justify-between">
                      <div className="overflow-hidden">
                        <p
                          className={`text-xs uppercase tracking-wider font-semibold mb-0.5 ${isDark ? "text-amber-400" : "text-amber-600"
                            }`}
                        >
                          Photographer
                        </p>

                        <h3
                          className={`font-bold text-base truncate ${isDark ? "text-slate-100" : "text-slate-900"
                            }`}
                        >
                          {ele.author}
                        </h3>
                      </div>

                      {/* Original Photo Link */}
                      <a
                        href={ele.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className={`p-2 rounded-lg transition-colors ${isDark
                            ? "text-slate-400 hover:text-white hover:bg-slate-800"
                            : "text-slate-500 hover:text-slate-900 hover:bg-slate-100"
                          }`}
                        title="Original Page"
                      >
                        <FiExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              /* Empty Search State */
              <div
                className={`flex flex-col items-center justify-center py-20 rounded-3xl border border-dashed my-8 ${isDark
                    ? "border-slate-800 bg-slate-900/50"
                    : "border-slate-300 bg-slate-100/50"
                  }`}
              >
                <div
                  className={`p-4 rounded-2xl mb-4 ${isDark
                      ? "bg-slate-800 text-slate-400"
                      : "bg-slate-200 text-slate-600"
                    }`}
                >
                  <FiSearch className="w-8 h-8" />
                </div>

                <h3 className="text-lg font-bold mb-1">
                  No matching photos found
                </h3>

                <p
                  className={`text-sm mb-6 text-center max-w-sm ${isDark ? "text-slate-400" : "text-slate-600"
                    }`}
                >
                  We couldn't find any photographer matching{" "}
                  <span className="font-semibold text-amber-500">
                    "{searchQuery}"
                  </span>
                  .
                </p>

                <button
                  onClick={() => setSearchQuery("")}
                  className="px-5 py-2.5 rounded-xl bg-amber-500 text-white font-semibold text-sm hover:bg-amber-600 transition-colors shadow-sm cursor-pointer"
                >
                  Clear Search Filter
                </button>
              </div>
            )}

            {/* Pagination */}
            <Prev_Next_btn
              page={page}
              setpage={setpage}
              theme={theme}
            />
          </div>
        )}
      </main>

      {/* Image Preview Modal */}
      {selectedImg && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={() => setSelectedImg(null)}
        >
          <div
            className={`relative max-w-4xl w-full rounded-2xl overflow-hidden shadow-2xl border ${isDark
                ? "bg-slate-900 border-slate-800 text-white"
                : "bg-white border-slate-200 text-slate-900"
              }`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between p-4 border-b border-slate-700/50">
              <div>
                <h3 className="font-bold text-lg">
                  {selectedImg.author}
                </h3>

                <p className="text-xs text-slate-400">
                  Dimensions: {selectedImg.width} x {selectedImg.height}px
                </p>
              </div>

              <button
                onClick={() => setSelectedImg(null)}
                className={`p-2 rounded-full transition-colors ${isDark
                    ? "hover:bg-slate-800 text-slate-400 hover:text-white"
                    : "hover:bg-slate-100 text-slate-600 hover:text-slate-900"
                  }`}
                aria-label="Close image preview"
              >
                <FiX className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Image */}
            <div className="max-h-[70vh] bg-black/90 flex items-center justify-center p-2 overflow-hidden">
              <img
                src={selectedImg.download_url}
                alt={selectedImg.author}
                className="max-h-[65vh] w-auto max-w-full object-contain rounded-lg shadow-lg"
              />
            </div>

            {/* Modal Actions */}
            <div className="p-4 flex items-center justify-between gap-4 border-t border-slate-700/50">
              <a
                href={selectedImg.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`text-sm font-semibold flex items-center gap-1.5 ${isDark
                    ? "text-amber-400 hover:underline"
                    : "text-amber-600 hover:underline"
                  }`}
              >
                <FiExternalLink className="w-4 h-4" />
                View Photo Source
              </a>

              <a
                href={selectedImg.download_url}
                target="_blank"
                download
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white rounded-xl font-semibold text-sm transition-colors shadow-sm"
              >
                <FiDownload className="w-4 h-4" />
                High Res Image
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Img_to_render;