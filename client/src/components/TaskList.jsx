function TaskList({ tasks, onEdit, onDelete }) {
  if (!tasks.length) {
    return <div className="empty-state">No tasks yet. Add one to get started.</div>;
  }

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <div className="task-card" key={task._id}>
          <div>
            <h3>{task.title}</h3>
            <p>{task.description}</p>
            <div className="task-meta">
              <span>{task.completed ? 'Completed' : 'Open'}</span>
              {task.owner?.name && <span>Owner: {task.owner.name}</span>}
            </div>
          </div>
          <div className="task-actions">
            <button onClick={() => onEdit(task)}>Edit</button>
            <button className="danger" onClick={() => onDelete(task._id)}>
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default TaskList;
