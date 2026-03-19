import { useCallback, useEffect, useRef, useState } from "react";

const InfiniteScrollPractise = () => {
  const [items, setItems] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  let observer = useRef();

  let lastElementRef = useCallback(
    (node) => {
      if (loading) return;
      if (observer.current) observer.current.disconnect();
      observer.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && hasMore) {
          setPage((prevPage) => prevPage + 1);
        }
      });

      if (node) observer.current.observe(node);
    },
    [loading, hasMore],
  );
  const fetchPosts = async () => {
    setIsLoading(true);
    setError(null);
    try {
      let response = await fetch(
        `https://jsonplaceholder.typicode.com/posts?_page=${page}&_limit=10`,
      );

      let data = await response.json();
      setItems((previousItem) => [...previousItem, ...data]);

      if (data.length === 0 || items.length + data.length >= 100) {
        setHasMore(false);
      }
    } catch (err) {
      setError(err);
    } finally {
      setIsLoading(false);
    }
  };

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
        Infinite Scroll Practice
      </h1>
      <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
        {items.map((post, index) => (
          <div
            key={`${post.id}-${index}`}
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
      </div>
    </div>
  );
};

export default InfiniteScrollPractise;
