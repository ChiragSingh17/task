import { useEffect, useState } from 'react';
import { request, authHeaders } from '../api';
import TaskForm from '../components/TaskForm';
import TaskList from '../components/TaskList';

function Dashboard({ token, user, onLogout }) {
  const [tasks, setTasks] = useState([]);
  const [selectedTask, setSelectedTask] = useState(null);
  const [message, setMessage] = useState(null);

  const loadTasks = async () => {
    try {
      const data = await request('/tasks', {
        headers: authHeaders(token),
      });
      setTasks(data);
    } catch (error) {
      setMessage(error.error || 'Unable to load tasks');
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const handleSave = async (taskData) => {
    try {
      if (selectedTask) {
        const updated = await request(`/tasks/${selectedTask._id}`, {
          method: 'PUT',
          headers: authHeaders(token),
          body: taskData,
        });
        setTasks((prev) => prev.map((task) => (task._id === updated._id ? updated : task)));
        setSelectedTask(null);
      } else {
        const created = await request('/tasks', {
          method: 'POST',
          headers: authHeaders(token),
          body: taskData,
        });
        setTasks((prev) => [created, ...prev]);
      }
      setMessage('Task saved successfully.');
    } catch (error) {
      setMessage(error.error || 'Unable to save task');
    }
  };

  const handleEdit = (task) => {
    setSelectedTask(task);
    setMessage(null);
  };

  const handleDelete = async (id) => {
    try {
      await request(`/tasks/${id}`, {
        method: 'DELETE',
        headers: authHeaders(token),
      });
      setTasks((prev) => prev.filter((task) => task._id !== id));
      setMessage('Task deleted successfully.');
    } catch (error) {
      setMessage(error.error || 'Unable to delete task');
    }
  };

  return (
    <div className="dashboard-shell">
      <header>
        <div>
          <h1>Task Dashboard</h1>
          <p>Welcome back, {user?.name || 'user'} ({user?.role})</p>
        </div>
        <button className="secondary" onClick={onLogout}>
          Log out
        </button>
      </header>

      <section className="dashboard-grid">
        <div className="panel">
          <h2>{selectedTask ? 'Edit task' : 'New task'}</h2>
          {message && <div className="message success">{message}</div>}
          <TaskForm onSave={handleSave} initial={selectedTask} />
        </div>

        <div className="panel">
          <h2>My tasks</h2>
          <TaskList tasks={tasks} onEdit={handleEdit} onDelete={handleDelete} />
        </div>
      </section>
    </div>
  );
}

export default Dashboard;
