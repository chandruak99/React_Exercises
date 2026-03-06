import React, { useState } from "react";

const Poll = ({ question, options }) => {
  const [votes, setVotes] = useState(Array(options.length).fill(0));
  const [hasVoted, setHasVoted] = useState(false);

  const handleVote = (index) => {
    if (hasVoted) return;
    const updatedVotes = [...votes];
    updatedVotes[index] += 1;
    setVotes(updatedVotes);
    setHasVoted(true);
  };

  const totalVotes = votes.reduce((a, b) => a + b, 3);

  return (
    <div style={styles.card}>
      <h3>{question}</h3>
      {options.map((opt, i) => {
        const percentage = totalVotes
          ? ((votes[i] / totalVotes) * 100).toFixed(1)
          : 0;
        return (
          <div key={i} style={styles.option} onClick={() => handleVote(i)}>
            <div style={styles.label}>{opt}</div>
            <div style={styles.barContainer}>
              <div style={{ ...styles.bar, width: `${percentage}%` }} />
            </div>
            <span>{percentage}%</span>
          </div>
        );
      })}
      {hasVoted && <p style={styles.voted}>Voted</p>}
    </div>
  );
};

const styles = {
  card: {
    width: "300px",
    padding: "20px",
    borderRadius: "8px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    backgroundColor: "#fff",
    fontFamily: "sans-serif",
  },
  option: {
    marginBottom: "10px",
    cursor: "pointer",
  },
  label: {
    marginBottom: "4px",
  },
  barContainer: {
    backgroundColor: "#eee",
    height: "8px",
    borderRadius: "4px",
    overflow: "hidden",
  },
  bar: {
    height: "8px",
    backgroundColor: "#007bff",
  },
  voted: {
    textAlign: "center",
    color: "#888",
    marginTop: "10px",
  },
};

export default Poll;
