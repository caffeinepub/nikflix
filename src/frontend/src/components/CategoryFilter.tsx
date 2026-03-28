import { CATEGORIES } from "../data/movies";

interface CategoryFilterProps {
  active: string;
  onChange: (cat: string) => void;
}

export default function CategoryFilter({
  active,
  onChange,
}: CategoryFilterProps) {
  return (
    <div className="flex items-center gap-2 overflow-x-auto px-4 md:px-12 py-4 movie-row-scroll">
      {CATEGORIES.map((cat) => (
        <button
          type="button"
          key={cat}
          data-ocid="filter.tab"
          onClick={() => onChange(cat)}
          className="flex-none px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 whitespace-nowrap"
          style={{
            background: active === cat ? "#E50914" : "rgba(255,255,255,0.1)",
            color: active === cat ? "white" : "rgba(255,255,255,0.7)",
            border:
              active === cat
                ? "1px solid #E50914"
                : "1px solid rgba(255,255,255,0.1)",
            transform: active === cat ? "scale(1.05)" : "scale(1)",
          }}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}
