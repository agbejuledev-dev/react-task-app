function TaskItem({ task, deleteTask, toggleTask }) {
  return (
    <li className="task">
      <div className="task-content">
        <span className={task.completed ? "completed" : ""}>{task.title}</span>
        {task.dueTime && (
          <small className="time">
            Due: {new Date(task.dueTime).toLocaleString()}
          </small>
        )}
      </div>

      <div className="actions">
        <div
          className={`status-toggle ${task.completed ? "done" : ""}`}
          onClick={!task.completed ? () => toggleTask(task.id) : undefined}
          style={{ cursor: task.completed ? "default" : "pointer" }}
        >
          {!task.completed && <div className="dot"></div>}
          <span>{task.completed ? "Completed" : "Pending"}</span>
        </div>

        <button className="delete" onClick={() => deleteTask(task.id)}>
          Delete
        </button>
      </div>
    </li>
  );
}

export default TaskItem;