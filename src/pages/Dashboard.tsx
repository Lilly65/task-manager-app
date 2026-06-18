import { useAuth0 } from '@auth0/auth0-react';
import { useNavigate } from 'react-router-dom';
import TaskList from '../components/TaskList';
import type { Auth0User } from '../types/auth.types';

const Dashboard = () => {
  const { user, logout } = useAuth0<Auth0User>();
  const navigate = useNavigate();

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h1>Task Dashboard</h1>
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          <span>Welcome, {user?.email}</span>
          <button onClick={() => navigate('/tasks/new')}>Create Task</button>
          <button onClick={() => logout({ logoutParams: { returnTo: window.location.origin + '/login' } })}>
            Log Out
          </button>
        </div>
      </div>
      <TaskList />
    </div>
  );
};

export default Dashboard;