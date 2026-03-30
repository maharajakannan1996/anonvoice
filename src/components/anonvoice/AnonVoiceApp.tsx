import React, { useState, useRef, useMemo } from "react";
import { AnimatePresence } from "framer-motion";
import { Post, Category } from "@/types/anonvoice";
import { SAMPLE_POSTS, generateAlias } from "@/lib/anonvoice-data";
import NavBar from "./NavBar";
import SubmissionCard from "./SubmissionCard";
import PostCard from "./PostCard";

export default function AnonVoiceApp() {
  const [posts, setPosts] = useState<Post[]>(SAMPLE_POSTS);
  const [activeFilter, setActiveFilter] = useState<Category>("All");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const filteredPosts = useMemo(() => {
    if (activeFilter === "All") return posts;
    return posts.filter((p) => p.category === activeFilter);
  }, [posts, activeFilter]);

  const handlePostClick = () => {
    textareaRef.current?.focus();
    textareaRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  const handleSubmit = (text: string, category: Exclude<Category, "All">) => {
    const newPost: Post = {
      id: Date.now().toString(),
      text,
      category,
      alias: generateAlias(),
      timestamp: new Date(),
      fireCount: 0,
      sameCount: 0,
      replies: [],
      userFired: false,
      userSamed: false,
    };
    setPosts((prev) => [newPost, ...prev]);
    // Set filter to All so new post is visible
    setActiveFilter("All");
  };

  const handleFire = (id: string) => {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === id
          ? {
              ...p,
              userFired: !p.userFired,
              fireCount: p.userFired ? p.fireCount - 1 : p.fireCount + 1,
            }
          : p
      )
    );
  };

  const handleSame = (id: string) => {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === id
          ? {
              ...p,
              userSamed: !p.userSamed,
              sameCount: p.userSamed ? p.sameCount - 1 : p.sameCount + 1,
            }
          : p
      )
    );
  };

  const handleAddReply = (postId: string, text: string) => {
    const newReply = {
      id: Date.now().toString(),
      text,
      alias: generateAlias(),
      timestamp: new Date(),
    };
    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId ? { ...p, replies: [...p.replies, newReply] } : p
      )
    );
  };

  // Split into two columns for masonry
  const leftCol = filteredPosts.filter((_, i) => i % 2 === 0);
  const rightCol = filteredPosts.filter((_, i) => i % 2 === 1);

  return (
    <div
      style={{
        backgroundColor: "#F5F0E8",
        minHeight: "100vh",
        position: "relative",
      }}
    >
      {/* Paper grain noise overlay */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E")`,
          pointerEvents: "none",
          zIndex: 1,
        }}
      />

      {/* Main content */}
      <div style={{ position: "relative", zIndex: 2 }}>
        <NavBar
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
          onPostClick={handlePostClick}
        />

        <main className="max-w-6xl mx-auto px-4 md:px-8 py-8">
          {/* Submission card - full width */}
          <div className="mb-10">
            <SubmissionCard onSubmit={handleSubmit} inputRef={textareaRef} />
          </div>

          {/* Feed header */}
          <div className="flex items-center gap-4 mb-6">
            <h2
              style={{
                fontFamily: "'Syne', sans-serif",
                fontWeight: 800,
                fontSize: "1.3rem",
                color: "#1A1A1A",
                letterSpacing: "-0.02em",
              }}
            >
              {activeFilter === "All" ? "ALL POSTS" : `# ${activeFilter.toUpperCase()}`}
            </h2>
            <span
              style={{
                backgroundColor: "#1A1A1A",
                color: "#FFE600",
                fontFamily: "'Space Grotesk', sans-serif",
                fontWeight: 700,
                fontSize: "0.75rem",
                padding: "3px 10px",
                border: "1.5px solid #1A1A1A",
              }}
            >
              {filteredPosts.length} posts
            </span>
            <div
              style={{
                flex: 1,
                height: "2px",
                backgroundColor: "#1A1A1A",
              }}
            />
          </div>

          {/* Empty state */}
          {filteredPosts.length === 0 && (
            <div
              style={{
                border: "2.5px dashed #1A1A1A",
                padding: "48px",
                textAlign: "center",
              }}
            >
              <div style={{ fontSize: "2.5rem", marginBottom: "12px" }}>👻</div>
              <p
                style={{
                  fontFamily: "'Syne', sans-serif",
                  fontWeight: 800,
                  fontSize: "1.1rem",
                  color: "#1A1A1A",
                }}
              >
                No posts yet in {activeFilter}
              </p>
              <p
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: "0.85rem",
                  color: "#666",
                  marginTop: "8px",
                }}
              >
                Be the first to say something!
              </p>
            </div>
          )}

          {/* Masonry grid - desktop two column, mobile single */}
          {filteredPosts.length > 0 && (
            <>
              {/* Desktop: two columns */}
              <div className="hidden md:grid md:grid-cols-2 gap-5">
                <div>
                  <AnimatePresence>
                    {leftCol.map((post, i) => (
                      <PostCard
                        key={post.id}
                        post={post}
                        index={i * 2}
                        onFire={handleFire}
                        onSame={handleSame}
                        onAddReply={handleAddReply}
                      />
                    ))}
                  </AnimatePresence>
                </div>
                <div>
                  <AnimatePresence>
                    {rightCol.map((post, i) => (
                      <PostCard
                        key={post.id}
                        post={post}
                        index={i * 2 + 1}
                        onFire={handleFire}
                        onSame={handleSame}
                        onAddReply={handleAddReply}
                      />
                    ))}
                  </AnimatePresence>
                </div>
              </div>

              {/* Mobile: single column */}
              <div className="md:hidden flex flex-col gap-4">
                <AnimatePresence>
                  {filteredPosts.map((post, i) => (
                    <PostCard
                      key={post.id}
                      post={post}
                      index={i}
                      onFire={handleFire}
                      onSame={handleSame}
                      onAddReply={handleAddReply}
                    />
                  ))}
                </AnimatePresence>
              </div>
            </>
          )}
        </main>

        {/* Footer */}
        <footer
          style={{
            borderTop: "2px solid #1A1A1A",
            backgroundColor: "#1A1A1A",
            padding: "20px",
            textAlign: "center",
            marginTop: "40px",
          }}
        >
          <span
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "0.8rem",
              color: "#FFE600",
              fontWeight: 500,
            }}
          >
            🔒 AnonVoice — Your identity is never stored. Ever.
          </span>
        </footer>
      </div>
    </div>
  );
}
