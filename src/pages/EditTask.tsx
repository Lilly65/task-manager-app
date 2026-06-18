import { useParams, useNavigate } from 'react-router-dom';
import { useTasks } from '../hooks/useTasks';
import TaskForm from '../components/TaskForm';
import type { CreateTaskInput } from '../types/task.types';

const EditTask = () => {
  const { id } = useParams<{ id: string }>();
  const { getTaskById, updateTask } = useTasks();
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

  const handleSubmit = (data: Omit<CreateTaskInput, 'userId'>) => {
    updateTask(task.id, data);
    navigate('/');
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '24px' }}>
      <h1>Edit Task</h1>
      <TaskForm initialValues={task} onSubmit={handleSubmit} />
    </div>
  );
};

export default EditTask;