import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Post, Reply } from "@/types/anonvoice";
import { CATEGORY_COLORS, generateAlias, formatTimestamp } from "@/lib/anonvoice-data";

interface PostCardProps {
  post: Post;
  index: number;
  onFire: (id: string) => void;
  onSame: (id: string) => void;
  onAddReply: (postId: string, text: string) => void;
}

export default function PostCard({ post, index, onFire, onSame, onAddReply }: PostCardProps) {
  const [repliesOpen, setRepliesOpen] = useState(false);
  const [replyText, setReplyText] = useState("");
  const catColors = CATEGORY_COLORS[post.category];

  const handleReplySubmit = () => {
    if (!replyText.trim()) return;
    onAddReply(post.id, replyText.trim());
    setReplyText("");
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{
        delay: index * 0.07,
        duration: 0.35,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{
        backgroundColor: "#FDFAF3",
        border: "2.5px solid #1A1A1A",
        boxShadow: "5px 5px 0 #1A1A1A",
        padding: "20px",
        breakInside: "avoid",
        marginBottom: "20px",
        display: "inline-block",
        width: "100%",
      }}
    >
      {/* Top row: alias + category */}
      <div className="flex items-center justify-between gap-2 mb-3 flex-wrap">
        {/* Alias pill */}
        <span
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "0.72rem",
            fontWeight: 600,
            backgroundColor: "#1A1A1A",
            color: "#FFE600",
            padding: "3px 10px",
            letterSpacing: "0.04em",
          }}
        >
          {post.alias}
        </span>

        {/* Category badge */}
        <span
          style={{
            fontFamily: "'Bricolage Grotesque', sans-serif",
            fontSize: "0.65rem",
            fontWeight: 700,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            backgroundColor: catColors.bg,
            color: catColors.text,
            border: "1.5px solid #1A1A1A",
            padding: "3px 10px",
          }}
        >
          {post.category}
        </span>
      </div>

      {/* Post text */}
      <p
        style={{
          fontFamily: "'Space Grotesk', sans-serif",
          fontSize: "0.95rem",
          fontWeight: 400,
          color: "#1A1A1A",
          lineHeight: 1.65,
          marginBottom: "14px",
        }}
      >
        {post.text}
      </p>

      {/* Timestamp */}
      <div
        style={{
          fontFamily: "'Space Grotesk', sans-serif",
          fontSize: "0.7rem",
          color: "#888",
          marginBottom: "14px",
        }}
      >
        {formatTimestamp(post.timestamp)}
      </div>

      {/* Reaction bar */}
      <div
        style={{
          borderTop: "1.5px solid #E8E4DA",
          paddingTop: "12px",
        }}
        className="flex items-center gap-3 flex-wrap"
      >
        {/* Fire button */}
        <ReactionButton
          emoji="🔥"
          count={post.fireCount}
          active={post.userFired}
          activeColor="#FF3D2E"
          label="Fire"
          onClick={() => onFire(post.id)}
        />

        {/* Same button */}
        <ReactionButton
          emoji="✊"
          count={post.sameCount}
          active={post.userSamed}
          activeColor="#4ECDC4"
          label="Same"
          onClick={() => onSame(post.id)}
        />

        {/* Reply button */}
        <button
          onClick={() => setRepliesOpen(!repliesOpen)}
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "0.78rem",
            fontWeight: 600,
            color: repliesOpen ? "#1A1A1A" : "#666",
            backgroundColor: repliesOpen ? "#FFE600" : "transparent",
            border: "1.5px solid #1A1A1A",
            padding: "4px 12px",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: "5px",
            transition: "all 0.15s ease",
            marginLeft: "auto",
          }}
        >
          💬 {post.replies.length} {post.replies.length === 1 ? "reply" : "replies"}
          <span style={{ fontSize: "0.6rem" }}>{repliesOpen ? "▲" : "▼"}</span>
        </button>
      </div>

      {/* Replies section */}
      <AnimatePresence>
        {repliesOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            style={{ overflow: "hidden" }}
          >
            <div
              style={{
                borderTop: "1.5px dashed #1A1A1A",
                marginTop: "14px",
                paddingTop: "14px",
              }}
            >
              {/* Existing replies */}
              {post.replies.length > 0 && (
                <div className="flex flex-col gap-3 mb-4">
                  {post.replies.map((reply) => (
                    <ReplyItem key={reply.id} reply={reply} />
                  ))}
                </div>
              )}

              {/* Reply input */}
              <div className="flex gap-2">
                <input
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleReplySubmit()}
                  placeholder="Add a reply anonymously..."
                  style={{
                    flex: 1,
                    backgroundColor: "#F5F0E8",
                    border: "2px solid #1A1A1A",
                    padding: "8px 12px",
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: "0.82rem",
                    color: "#1A1A1A",
                    outline: "none",
                  }}
                />
                <button
                  onClick={handleReplySubmit}
                  disabled={!replyText.trim()}
                  style={{
                    backgroundColor: replyText.trim() ? "#1A1A1A" : "#ccc",
                    color: "#FFE600",
                    border: "2px solid #1A1A1A",
                    padding: "8px 14px",
                    fontFamily: "'Syne', sans-serif",
                    fontWeight: 800,
                    fontSize: "0.75rem",
                    cursor: replyText.trim() ? "pointer" : "not-allowed",
                    letterSpacing: "0.04em",
                  }}
                >
                  REPLY
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

interface ReactionButtonProps {
  emoji: string;
  count: number;
  active: boolean;
  activeColor: string;
  label: string;
  onClick: () => void;
}

function ReactionButton({ emoji, count, active, activeColor, label, onClick }: ReactionButtonProps) {
  return (
    <motion.button
      onClick={onClick}
      whileTap={{ scale: 1.3 }}
      transition={{ type: "spring", stiffness: 400, damping: 10 }}
      style={{
        fontFamily: "'Space Grotesk', sans-serif",
        fontSize: "0.78rem",
        fontWeight: 600,
        color: active ? "#1A1A1A" : "#555",
        backgroundColor: active ? activeColor : "transparent",
        border: `1.5px solid ${active ? "#1A1A1A" : "#ccc"}`,
        padding: "4px 12px",
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        gap: "5px",
        transition: "background-color 0.15s ease, border-color 0.15s ease",
      }}
    >
      {emoji} <span>{count}</span>
    </motion.button>
  );
}

interface ReplyItemProps {
  reply: Reply;
}

function ReplyItem({ reply }: ReplyItemProps) {
  return (
    <div
      style={{
        backgroundColor: "#F5F0E8",
        border: "1.5px solid #D8D4CC",
        padding: "10px 14px",
        borderLeft: "3px solid #1A1A1A",
      }}
    >
      <div className="flex items-center gap-2 mb-1">
        <span
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "0.65rem",
            fontWeight: 700,
            backgroundColor: "#1A1A1A",
            color: "#FFE600",
            padding: "2px 7px",
          }}
        >
          {reply.alias}
        </span>
        <span
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "0.65rem",
            color: "#999",
          }}
        >
          {formatTimestamp(reply.timestamp)}
        </span>
      </div>
      <p
        style={{
          fontFamily: "'Space Grotesk', sans-serif",
          fontSize: "0.85rem",
          color: "#1A1A1A",
          lineHeight: 1.55,
        }}
      >
        {reply.text}
      </p>
    </div>
  );
}
