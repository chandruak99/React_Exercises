import React, { useState, useEffect, useRef, useCallback } from "react";

const InfiniteScrollMachine = () => {
  const [items, setItems] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [error, setError] = useState(null);

  // 1. The Observer Reference
  const observer = useRef();

  // 2. The Sentinel Ref (The logic to trigger the next fetch)
  const lastElementRef = useCallback(
    (node) => {
      if (loading) return; // Don't trigger if already fetching
      if (observer.current) observer.current.disconnect();

      observer.current = new IntersectionObserver((entries) => {
        // If the 'sentinel' div is visible and there's more data to fetch
        if (entries[0].isIntersecting && hasMore) {
          setPage((prevPage) => prevPage + 1);
        }
      });

      if (node) observer.current.observe(node);
    },
    [loading, hasMore],
  );

  // 3. The Data Fetching Logic
  const fetchPosts = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(
        `https://jsonplaceholder.typicode.com/posts?_page=${page}&_limit=10`,
      );
      const data = await response.json();

      setItems((prevItems) => [...prevItems, ...data]);

      // JSONPlaceholder has 100 posts total.
      // If we get an empty array or reach 100, stop fetching.
      if (data.length === 0 || items.length + data.length >= 100) {
        setHasMore(false);
      }
    } catch (err) {
      setError("Failed to fetch data. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Trigger fetch when page changes
  useEffect(() => {
    fetchPosts();
  }, [page]);

  return (
    <div
      style={{ maxWidth: "600px", margin: "0 auto", fontFamily: "sans-serif" }}
    >
      <h1
        style={{
          textAlign: "center",
          position: "sticky",
          top: 0,
          background: "white",
          padding: "10px",
        }}
      >
        Infinite Scroll Feed
      </h1>

      <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
        {items.map((post, index) => (
          <div
            key={`${post.id}-${index}`} // Composite key to be safe
            style={{
              padding: "20px",
              border: "1px solid #ddd",
              borderRadius: "8px",
              background: "#f9f9f9",
            }}
          >
            <h3 style={{ margin: "0 0 10px 0", textTransform: "capitalize" }}>
              {post.title}
            </h3>
            <p style={{ color: "#555", fontSize: "14px" }}>{post.body}</p>
          </div>
        ))}
      </div>

      {/* --- THE SENTINEL --- */}
      <div
        ref={lastElementRef}
        style={{ padding: "20px", textAlign: "center", minHeight: "50px" }}
      >
        {loading && (
          <div
            className="spinner"
            style={{ fontWeight: "bold", color: "#007bff" }}
          >
            🌀 Loading more posts...
          </div>
        )}
        {!hasMore && (
          <p style={{ color: "#888" }}>
            ✅ You've reached the end of the internet.
          </p>
        )}
        {error && <p style={{ color: "red" }}>{error}</p>}
      </div>
    </div>
  );
};

export default InfiniteScrollMachine;
