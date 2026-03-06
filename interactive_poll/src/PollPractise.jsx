import { useState } from "react";

const PollPractise = ({ question, options }) => {
  const [votes, setVotes] = useState(Array(options.length).fill(0));

  const [isVoted, setIsVoted] = useState(false);

  let totalVotes = votes.reduce((a, b) => a + b, 0);

  const handleVote = (index) => {
    if (isVoted) return;
    const updatedVotes = [...votes];
    updatedVotes[index] = updatedVotes[index] + 1;
    setVotes(updatedVotes);
    setIsVoted(isVoted);
  };

  return (
    <div style={styles.card}>
      <h3>{question}</h3>
      {options.map((opt, i) => {
        const totalPercentage = totalVotes
          ? ((votes[i] / totalVotes) * 100).toFixed(1)
          : 0;
        return (
          <div key={i} style={styles.option} onClick={() => handleVote(i)}>
            <div>{opt}</div>
            <div style={styles.barContainer}>
              <div
                style={{ ...styles.bar, width: `${totalPercentage}%` }}
              ></div>
            </div>
            <span>{totalPercentage}%</span>
          </div>
        );
      })}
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

  option: {},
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
};

export default PollPractise;
