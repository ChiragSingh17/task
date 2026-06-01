import { useState, useEffect } from 'react';

function TaskForm({ onSave, initial }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    if (initial) {
      setTitle(initial.title || '');
      setDescription(initial.description || '');
      setCompleted(initial.completed || false);
    }
  }, [initial]);

  const handleSubmit = (event) => {
    event.preventDefault();
    onSave({ title, description, completed });
    setTitle('');
    setDescription('');
    setCompleted(false);
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <label>
        Title
        <input value={title} onChange={(e) => setTitle(e.target.value)} required />
      </label>
      <label>
        Description
        <textarea value={description} onChange={(e) => setDescription(e.target.value)} />
      </label>
      <label className="checkbox-label">
        <input type="checkbox" checked={completed} onChange={(e) => setCompleted(e.target.checked)} />
        Completed
      </label>
      <button type="submit">Save Task</button>
    </form>
  );
}

export default TaskForm;
