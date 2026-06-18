import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { Task, CreateTaskInput, Priority, Status } from '../types/task.types';

interface TaskFormProps {
  initialValues?: Task;
  onSubmit: (data: Omit<CreateTaskInput, 'userId'>) => void;
}

const TaskForm = ({ initialValues, onSubmit }: TaskFormProps) => {
  const navigate = useNavigate();

  const [title, setTitle] = useState<string>(initialValues?.title ?? '');
  const [description, setDescription] = useState<string>(initialValues?.description ?? '');
  const [priority, setPriority] = useState<Priority>(initialValues?.priority ?? 'medium');
  const [status, setStatus] = useState<Status>(initialValues?.status ?? 'todo');
  const [dueDate, setDueDate] = useState<string>(initialValues?.dueDate ?? '');
  const [errors, setErrors] = useState<Partial<Record<keyof CreateTaskInput, string>>>({});

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof CreateTaskInput, string>> = {};

    if (!title.trim()) {
      newErrors.title = 'Title is required';
    }
    if (!description.trim()) {
      newErrors.description = 'Description is required';
    }
    if (!dueDate) {
      newErrors.dueDate = 'Due date is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    onSubmit({ title, description, priority, status, dueDate });
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: '500px' }}>
      <div>
        <label>Title</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{ display: 'block', width: '100%', padding: '8px', marginTop: '4px' }}
        />
        {errors.title && <p style={{ color: 'red', margin: '4px 0 0' }}>{errors.title}</p>}
      </div>

      <div>
        <label>Description</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          style={{ display: 'block', width: '100%', padding: '8px', marginTop: '4px', minHeight: '100px' }}
        />
        {errors.description && <p style={{ color: 'red', margin: '4px 0 0' }}>{errors.description}</p>}
      </div>

      <div>
        <label>Priority</label>
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value as Priority)}
          style={{ display: 'block', width: '100%', padding: '8px', marginTop: '4px' }}
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </div>

      <div>
        <label>Status</label>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value as Status)}
          style={{ display: 'block', width: '100%', padding: '8px', marginTop: '4px' }}
        >
          <option value="todo">To Do</option>
          <option value="in-progress">In Progress</option>
          <option value="done">Done</option>
        </select>
      </div>

      <div>
        <label>Due Date</label>
        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          style={{ display: 'block', width: '100%', padding: '8px', marginTop: '4px' }}
        />
        {errors.dueDate && <p style={{ color: 'red', margin: '4px 0 0' }}>{errors.dueDate}</p>}
      </div>

      <div style={{ display: 'flex', gap: '8px' }}>
        <button type="submit">Save Task</button>
        <button type="button" onClick={() => navigate('/')}>Cancel</button>
      </div>
    </form>
  );
};

export default TaskForm;