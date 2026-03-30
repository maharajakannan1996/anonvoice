import { Category } from "@/types/anonvoice";
import { CATEGORIES } from "@/lib/anonvoice-data";

interface NavBarProps {
  activeFilter: Category;
  onFilterChange: (cat: Category) => void;
  onPostClick: () => void;
}

export default function NavBar({ activeFilter, onFilterChange, onPostClick }: NavBarProps) {
  return (
    <header
      style={{ borderBottom: "3px solid #1A1A1A" }}
      className="sticky top-0 z-50 w-full"
    >
      <div
        style={{ backgroundColor: "#F5F0E8" }}
        className="w-full"
      >
        {/* Main nav row */}
        <div className="flex items-center justify-between px-4 md:px-8 py-3 gap-4">
          {/* Wordmark */}
          <div className="flex-shrink-0">
            <span
              style={{
                fontFamily: "'Syne', sans-serif",
                fontWeight: 800,
                fontSize: "clamp(1.4rem, 3vw, 2rem)",
                color: "#1A1A1A",
                letterSpacing: "-0.03em",
                lineHeight: 1,
              }}
            >
              ANON
              <span style={{ color: "#FF3D2E" }}>VOICE</span>
            </span>
          </div>

          {/* Post Anonymously CTA */}
          <button
            onClick={onPostClick}
            style={{
              backgroundColor: "#FFE600",
              border: "2.5px solid #1A1A1A",
              boxShadow: "4px 4px 0 #1A1A1A",
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 700,
              fontSize: "0.85rem",
              color: "#1A1A1A",
              padding: "8px 18px",
              cursor: "pointer",
              letterSpacing: "0.02em",
              transition: "transform 0.1s ease, box-shadow 0.1s ease",
              whiteSpace: "nowrap",
            }}
            onMouseDown={(e) => {
              (e.currentTarget as HTMLButtonElement).style.transform = "translate(2px, 2px)";
              (e.currentTarget as HTMLButtonElement).style.boxShadow = "2px 2px 0 #1A1A1A";
            }}
            onMouseUp={(e) => {
              (e.currentTarget as HTMLButtonElement).style.transform = "";
              (e.currentTarget as HTMLButtonElement).style.boxShadow = "4px 4px 0 #1A1A1A";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.transform = "";
              (e.currentTarget as HTMLButtonElement).style.boxShadow = "4px 4px 0 #1A1A1A";
            }}
          >
            ✏️ POST ANONYMOUSLY
          </button>
        </div>

        {/* Filter pills row */}
        <div
          style={{ borderTop: "2px solid #1A1A1A" }}
          className="px-4 md:px-8 py-2 overflow-x-auto"
        >
          <div className="flex gap-2 min-w-max">
            {CATEGORIES.map((cat) => {
              const isActive = activeFilter === cat;
              return (
                <button
                  key={cat}
                  onClick={() => onFilterChange(cat)}
                  style={{
                    fontFamily: "'Bricolage Grotesque', sans-serif",
                    fontWeight: isActive ? 700 : 500,
                    fontSize: "0.72rem",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    padding: "5px 14px",
                    border: "2px solid #1A1A1A",
                    backgroundColor: isActive ? "#1A1A1A" : "transparent",
                    color: isActive ? "#FFE600" : "#1A1A1A",
                    cursor: "pointer",
                    transition: "all 0.12s ease",
                    boxShadow: isActive ? "3px 3px 0 #FF3D2E" : "none",
                  }}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </header>
  );
}
