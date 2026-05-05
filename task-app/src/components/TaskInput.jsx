import { useState } from "react";

function TaskInput({ addTask }) {
  const [input, setInput] = useState("");
  const [time, setTime] = useState("");

  const handleSubmit = () => {
    if (!input.trim()) return;

    addTask(input, time);
    setInput("");
    setTime("");
  };

  return (
    <div className="input-section">
      <input
        type="text"
        placeholder="Enter task..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <input
        type="datetime-local"
        value={time}
        onChange={(e) => setTime(e.target.value)}
      />

      <button onClick={handleSubmit}>Add</button>
    </div>
  );
}

export default TaskInput;