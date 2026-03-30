import React, { useState, useRef } from "react";
import { Category } from "@/types/anonvoice";
import { CATEGORY_COLORS } from "@/lib/anonvoice-data";

const POST_CATEGORIES: Exclude<Category, "All">[] = [
  "Professors", "Dining", "Housing", "Events", "Admin", "Other"
];

const MAX_CHARS = 280;

interface SubmissionCardProps {
  onSubmit: (text: string, category: Exclude<Category, "All">) => void;
  inputRef?: React.RefObject<HTMLTextAreaElement>;
}

export default function SubmissionCard({ onSubmit, inputRef }: SubmissionCardProps) {
  const [text, setText] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<Exclude<Category, "All">>("Other");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const charsLeft = MAX_CHARS - text.length;
  const isOverLimit = charsLeft < 0;
  const isEmpty = text.trim().length === 0;
  const canSubmit = !isEmpty && !isOverLimit;

  const handleSubmit = () => {
    if (!canSubmit) return;
    setIsSubmitting(true);
    setTimeout(() => {
      onSubmit(text.trim(), selectedCategory);
      setText("");
      setSelectedCategory("Other");
      setIsSubmitting(false);
    }, 200);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
      handleSubmit();
    }
  };

  return (
    <div
      style={{
        backgroundColor: "#FDFAF3",
        border: "3px solid #1A1A1A",
        boxShadow: "6px 6px 0 #1A1A1A",
        padding: "24px",
      }}
      className="w-full"
    >
      {/* Header */}
      <div className="flex items-center gap-2 mb-4">
        <span style={{ fontSize: "1.2rem" }}>📢</span>
        <span
          style={{
            fontFamily: "'Syne', sans-serif",
            fontWeight: 800,
            fontSize: "1.1rem",
            color: "#1A1A1A",
            letterSpacing: "-0.02em",
          }}
        >
          SPEAK YOUR TRUTH
        </span>
        <span
          style={{
            fontFamily: "'Bricolage Grotesque', sans-serif",
            fontSize: "0.65rem",
            fontWeight: 600,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            backgroundColor: "#FFE600",
            border: "1.5px solid #1A1A1A",
            padding: "2px 8px",
            marginLeft: "auto",
          }}
        >
          100% ANONYMOUS
        </span>
      </div>

      {/* Textarea */}
      <div className="relative mb-4">
        <textarea
          ref={inputRef}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="What's happening on campus? Spill it — no one will know it was you..."
          maxLength={MAX_CHARS + 20}
          rows={4}
          style={{
            width: "100%",
            backgroundColor: "#F5F0E8",
            border: `2.5px solid ${isOverLimit ? "#FF3D2E" : "#1A1A1A"}`,
            padding: "14px 16px",
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "0.95rem",
            color: "#1A1A1A",
            resize: "vertical",
            outline: "none",
            lineHeight: 1.6,
          }}
        />
        {/* Character counter */}
        <div
          className="flex justify-end mt-1"
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "0.78rem",
            fontWeight: 600,
            color: charsLeft <= 20 ? (isOverLimit ? "#FF3D2E" : "#FF6B35") : "#888",
          }}
        >
          {isOverLimit ? `−${Math.abs(charsLeft)}` : charsLeft} chars
          {charsLeft <= 20 && !isOverLimit && " — almost there!"}
          {isOverLimit && " — too long!"}
        </div>
      </div>

      {/* Category selector */}
      <div className="mb-5">
        <div
          style={{
            fontFamily: "'Bricolage Grotesque', sans-serif",
            fontSize: "0.68rem",
            fontWeight: 700,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: "#666",
            marginBottom: "8px",
          }}
        >
          TAG YOUR POST:
        </div>
        <div className="flex flex-wrap gap-2">
          {POST_CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat;
            const colors = CATEGORY_COLORS[cat];
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                style={{
                  fontFamily: "'Bricolage Grotesque', sans-serif",
                  fontWeight: 700,
                  fontSize: "0.7rem",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  padding: "5px 12px",
                  border: "2px solid #1A1A1A",
                  backgroundColor: isSelected ? colors.bg : "transparent",
                  color: isSelected ? colors.text : "#1A1A1A",
                  cursor: "pointer",
                  boxShadow: isSelected ? "3px 3px 0 #1A1A1A" : "none",
                  transition: "all 0.1s ease",
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Submit */}
      <div className="flex items-center justify-between">
        <span
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "0.75rem",
            color: "#888",
          }}
        >
          Ctrl+Enter to submit
        </span>
        <button
          onClick={handleSubmit}
          disabled={!canSubmit || isSubmitting}
          style={{
            backgroundColor: canSubmit ? "#FF3D2E" : "#ccc",
            border: "2.5px solid #1A1A1A",
            boxShadow: canSubmit ? "4px 4px 0 #1A1A1A" : "none",
            fontFamily: "'Syne', sans-serif",
            fontWeight: 800,
            fontSize: "0.9rem",
            color: canSubmit ? "#FFFFFF" : "#888",
            padding: "10px 28px",
            cursor: canSubmit ? "pointer" : "not-allowed",
            letterSpacing: "0.04em",
            transition: "transform 0.1s ease, box-shadow 0.1s ease",
          }}
          onMouseDown={(e) => {
            if (!canSubmit) return;
            (e.currentTarget as HTMLButtonElement).style.transform = "translate(2px, 2px)";
            (e.currentTarget as HTMLButtonElement).style.boxShadow = "2px 2px 0 #1A1A1A";
          }}
          onMouseUp={(e) => {
            if (!canSubmit) return;
            (e.currentTarget as HTMLButtonElement).style.transform = "";
            (e.currentTarget as HTMLButtonElement).style.boxShadow = "4px 4px 0 #1A1A1A";
          }}
          onMouseLeave={(e) => {
            if (!canSubmit) return;
            (e.currentTarget as HTMLButtonElement).style.transform = "";
            (e.currentTarget as HTMLButtonElement).style.boxShadow = "4px 4px 0 #1A1A1A";
          }}
        >
          {isSubmitting ? "POSTING..." : "POST IT →"}
        </button>
      </div>
    </div>
  );
}
