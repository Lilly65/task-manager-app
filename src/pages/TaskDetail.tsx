import { useParams, useNavigate } from 'react-router-dom';
import { useTasks } from '../hooks/useTasks';

const TaskDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { getTaskById, deleteTask } = useTasks();
  const navigate = useNavigate();

  const task = getTaskById(id ?? '');

  if (!task) {
    return (
      <div style={{ maxWidth: '800px', margin: '0 auto', padding: '24px' }}>
        <p>Task not found.</p>
        <button onClick={() => navigate('/')}>Back to Dashboard</button>
      </div>
    );
  }

  const handleDelete = () => {
    deleteTask(task.id);
    navigate('/');
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '24px' }}>
      <h1>{task.title}</h1>
      <p>{task.description}</p>
      <p>Status: {task.status}</p>
      <p>Priority: {task.priority}</p>
      <p>Due Date: {task.dueDate}</p>
      <div style={{ display: 'flex', gap: '8px', marginTop: '16px' }}>
        <button onClick={() => navigate(`/tasks/${task.id}/edit`)}>Edit</button>
        <button onClick={handleDelete}>Delete</button>
        <button onClick={() => navigate('/')}>Back to Dashboard</button>
      </div>
    </div>
  );
};

export default TaskDetail;