import { useNavigate } from 'react-router-dom';
import { useAuth0 } from '@auth0/auth0-react';
import { useTasks } from '../hooks/useTasks';
import TaskForm from '../components/TaskForm';
import type { CreateTaskInput } from '../types/task.types';

const CreateTask = () => {
  const { addTask } = useTasks();
  const { user } = useAuth0();
  const navigate = useNavigate();

  const handleSubmit = (data: Omit<CreateTaskInput, 'userId'>) => {
    addTask({
      ...data,
      userId: user?.sub ?? '',
    });
    navigate('/');
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '24px' }}>
      <h1>Create Task</h1>
      <TaskForm onSubmit={handleSubmit} />
    </div>
  );
};

export default CreateTask;