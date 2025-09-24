import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { tasksAPI } from '../services/api';
import { Task } from '../types';
import { CheckSquare, Plus, Users, Clock, CheckCircle, AlertCircle } from 'lucide-react';
import toast from 'react-hot-toast';

const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    inProgress: 0,
    completed: 0
  });

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const response = await tasksAPI.getTasks({ limit: 5 });
      setTasks(response.data.data.tasks);
      
      // Calculate stats
      const allTasksResponse = await tasksAPI.getTasks({ limit: 100 });
      const allTasks = allTasksResponse.data.data.tasks;
      
      setStats({
        total: allTasks.length,
        pending: allTasks.filter(task => task.status === 'pending').length,
        inProgress: allTasks.filter(task => task.status === 'in-progress').length,
        completed: allTasks.filter(task => task.status === 'completed').length
      });
    } catch (error: any) {
      toast.error('Failed to load tasks');
    } finally {
      setLoading(false);
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return <Clock size={16} style={{ color: '#856404' }} />;
      case 'in-progress':
        return <AlertCircle size={16} style={{ color: '#004085' }} />;
      case 'completed':
        return <CheckCircle size={16} style={{ color: '#155724' }} />;
      default:
        return <Clock size={16} />;
    }
  };

  const getStatusBadge = (status: string) => {
    return `status-badge status-${status.replace('-', '-')}`;
  };

  const getPriorityBadge = (priority: string) => {
    return `priority-badge priority-${priority}`;
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1>Welcome back, {user?.name}!</h1>
          <p className="text-muted">Here's what's happening with your tasks.</p>
        </div>
        <Link to="/tasks/new" className="btn btn-primary">
          <Plus size={16} style={{ marginRight: '8px' }} />
          New Task
        </Link>
      </div>

      {/* Stats Cards */}
      <div className="d-flex gap-3 mb-4" style={{ flexWrap: 'wrap' }}>
        <div className="card" style={{ flex: '1', minWidth: '200px' }}>
          <div className="d-flex align-items-center">
            <CheckSquare size={32} style={{ color: '#007bff', marginRight: '16px' }} />
            <div>
              <h3 style={{ margin: 0, fontSize: '24px' }}>{stats.total}</h3>
              <p style={{ margin: 0, color: '#666' }}>Total Tasks</p>
            </div>
          </div>
        </div>

        <div className="card" style={{ flex: '1', minWidth: '200px' }}>
          <div className="d-flex align-items-center">
            <Clock size={32} style={{ color: '#856404', marginRight: '16px' }} />
            <div>
              <h3 style={{ margin: 0, fontSize: '24px' }}>{stats.pending}</h3>
              <p style={{ margin: 0, color: '#666' }}>Pending</p>
            </div>
          </div>
        </div>

        <div className="card" style={{ flex: '1', minWidth: '200px' }}>
          <div className="d-flex align-items-center">
            <AlertCircle size={32} style={{ color: '#004085', marginRight: '16px' }} />
            <div>
              <h3 style={{ margin: 0, fontSize: '24px' }}>{stats.inProgress}</h3>
              <p style={{ margin: 0, color: '#666' }}>In Progress</p>
            </div>
          </div>
        </div>

        <div className="card" style={{ flex: '1', minWidth: '200px' }}>
          <div className="d-flex align-items-center">
            <CheckCircle size={32} style={{ color: '#155724', marginRight: '16px' }} />
            <div>
              <h3 style={{ margin: 0, fontSize: '24px' }}>{stats.completed}</h3>
              <p style={{ margin: 0, color: '#666' }}>Completed</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Tasks */}
      <div className="card">
        <div className="card-header">
          <div className="d-flex justify-content-between align-items-center">
            <h2 className="card-title">Recent Tasks</h2>
            <Link to="/tasks" className="btn btn-secondary btn-sm">
              View All
            </Link>
          </div>
        </div>

        {tasks.length === 0 ? (
          <div className="text-center" style={{ padding: '40px' }}>
            <CheckSquare size={48} style={{ color: '#ccc', marginBottom: '16px' }} />
            <h3>No tasks yet</h3>
            <p>Create your first task to get started!</p>
            <Link to="/tasks/new" className="btn btn-primary">
              <Plus size={16} style={{ marginRight: '8px' }} />
              Create Task
            </Link>
          </div>
        ) : (
          <div>
            {tasks.map((task) => (
              <div key={task._id} className="d-flex justify-content-between align-items-center" 
                   style={{ padding: '16px 0', borderBottom: '1px solid #eee' }}>
                <div className="d-flex align-items-center gap-3">
                  {getStatusIcon(task.status)}
                  <div>
                    <h4 style={{ margin: 0, fontSize: '16px' }}>{task.title}</h4>
                    {task.description && (
                      <p style={{ margin: 0, color: '#666', fontSize: '14px' }}>
                        {task.description}
                      </p>
                    )}
                  </div>
                </div>
                <div className="d-flex align-items-center gap-2">
                  <span className={getStatusBadge(task.status)}>
                    {task.status.replace('-', ' ')}
                  </span>
                  <span className={getPriorityBadge(task.priority)}>
                    {task.priority}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Quick Actions</h2>
        </div>
        <div className="d-flex gap-3" style={{ flexWrap: 'wrap' }}>
          <Link to="/tasks/new" className="btn btn-primary">
            <Plus size={16} style={{ marginRight: '8px' }} />
            Create Task
          </Link>
          <Link to="/tasks" className="btn btn-secondary">
            <CheckSquare size={16} style={{ marginRight: '8px' }} />
            View All Tasks
          </Link>
          {user?.role === 'admin' && (
            <Link to="/users" className="btn btn-secondary">
              <Users size={16} style={{ marginRight: '8px' }} />
              Manage Users
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
