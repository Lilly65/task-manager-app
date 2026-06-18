import { useTasks } from '../hooks/useTasks';
import TaskCard from './TaskCard';

const TaskList = () => {
  const { tasks } = useTasks();

  if (tasks.length === 0) {
    return <p>No tasks yet. Create one to get started.</p>;
  }

  return (
    <div>
      {tasks.map((task) => (
        <TaskCard key={task.id} task={task} />
      ))}
    </div>
  );
};

export default TaskList;