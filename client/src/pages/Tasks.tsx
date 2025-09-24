import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { tasksAPI } from '../services/api';
import { Task, PaginationInfo } from '../types';
import { Plus, Search, Filter, Edit, Trash2, Archive, Clock, AlertCircle, CheckCircle } from 'lucide-react';
import toast from 'react-hot-toast';

const Tasks: React.FC = () => {
  const { } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState<PaginationInfo | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState({
    status: '',
    priority: '',
    search: ''
  });

  const fetchTasks = useCallback(async () => {
    try {
      setLoading(true);
      const params: any = {
        page: currentPage,
        limit: 10
      };

      if (filters.status) params.status = filters.status;
      if (filters.priority) params.priority = filters.priority;
      if (filters.search) params.search = filters.search;

      const response = await tasksAPI.getTasks(params);
      setTasks(response.data.data.tasks);
      setPagination(response.data.data.pagination);
    } catch (error: any) {
      toast.error('Failed to load tasks');
    } finally {
      setLoading(false);
    }
  }, [currentPage, filters]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const handleDelete = async (taskId: string) => {
    if (!window.confirm('Are you sure you want to delete this task?')) {
      return;
    }

    try {
      await tasksAPI.deleteTask(taskId);
      toast.success('Task deleted successfully');
      fetchTasks();
    } catch (error: any) {
      toast.error('Failed to delete task');
    }
  };

  const handleArchive = async (taskId: string) => {
    try {
      await tasksAPI.archiveTask(taskId);
      toast.success('Task archived successfully');
      fetchTasks();
    } catch (error: any) {
      toast.error('Failed to archive task');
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

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString();
  };

  const handleFilterChange = (key: string, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value }));
    setCurrentPage(1);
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
        <h1>Tasks</h1>
        <Link to="/tasks/new" className="btn btn-primary">
          <Plus size={16} style={{ marginRight: '8px' }} />
          New Task
        </Link>
      </div>

      {/* Filters */}
      <div className="card mb-4">
        <div className="d-flex gap-3 align-items-center" style={{ flexWrap: 'wrap' }}>
          <div className="d-flex align-items-center gap-2">
            <Search size={16} />
            <input
              type="text"
              className="form-control"
              placeholder="Search tasks..."
              value={filters.search}
              onChange={(e) => handleFilterChange('search', e.target.value)}
              style={{ width: '200px' }}
            />
          </div>

          <div className="d-flex align-items-center gap-2">
            <Filter size={16} />
            <select
              className="form-select"
              value={filters.status}
              onChange={(e) => handleFilterChange('status', e.target.value)}
              style={{ width: '150px' }}
            >
              <option value="">All Status</option>
              <option value="pending">Pending</option>
              <option value="in-progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>
          </div>

          <div className="d-flex align-items-center gap-2">
            <select
              className="form-select"
              value={filters.priority}
              onChange={(e) => handleFilterChange('priority', e.target.value)}
              style={{ width: '150px' }}
            >
              <option value="">All Priority</option>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>
        </div>
      </div>

      {/* Tasks List */}
      <div className="card">
        {tasks.length === 0 ? (
          <div className="text-center" style={{ padding: '40px' }}>
            <CheckCircle size={48} style={{ color: '#ccc', marginBottom: '16px' }} />
            <h3>No tasks found</h3>
            <p>Create your first task or adjust your filters.</p>
            <Link to="/tasks/new" className="btn btn-primary">
              <Plus size={16} style={{ marginRight: '8px' }} />
              Create Task
            </Link>
          </div>
        ) : (
          <div>
            {tasks.map((task) => (
              <div key={task._id} className="d-flex justify-content-between align-items-center" 
                   style={{ padding: '20px', borderBottom: '1px solid #eee' }}>
                <div className="d-flex align-items-center gap-3" style={{ flex: 1 }}>
                  {getStatusIcon(task.status)}
                  <div style={{ flex: 1 }}>
                    <div className="d-flex align-items-center gap-2 mb-2">
                      <h4 style={{ margin: 0, fontSize: '16px' }}>{task.title}</h4>
                      <span className={getStatusBadge(task.status)}>
                        {task.status.replace('-', ' ')}
                      </span>
                      <span className={getPriorityBadge(task.priority)}>
                        {task.priority}
                      </span>
                    </div>
                    
                    {task.description && (
                      <p style={{ margin: 0, color: '#666', fontSize: '14px', marginBottom: '8px' }}>
                        {task.description}
                      </p>
                    )}
                    
                    <div className="d-flex align-items-center gap-4" style={{ fontSize: '12px', color: '#666' }}>
                      <span>Created: {formatDate(task.createdAt)}</span>
                      {task.dueDate && (
                        <span>Due: {formatDate(task.dueDate)}</span>
                      )}
                      {task.assignedTo && (
                        <span>Assigned to: {task.assignedTo.name}</span>
                      )}
                      {task.tags.length > 0 && (
                        <div className="d-flex gap-1">
                          {task.tags.map((tag, index) => (
                            <span key={index} style={{ 
                              background: '#f0f0f0', 
                              padding: '2px 6px', 
                              borderRadius: '4px',
                              fontSize: '10px'
                            }}>
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div className="d-flex align-items-center gap-2">
                  <Link 
                    to={`/tasks/${task._id}/edit`}
                    className="btn btn-secondary btn-sm"
                  >
                    <Edit size={14} />
                  </Link>
                  
                  <button
                    onClick={() => handleArchive(task._id)}
                    className="btn btn-secondary btn-sm"
                    title="Archive task"
                  >
                    <Archive size={14} />
                  </button>
                  
                  <button
                    onClick={() => handleDelete(task._id)}
                    className="btn btn-danger btn-sm"
                    title="Delete task"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Pagination */}
      {pagination && pagination.totalPages > 1 && (
        <div className="d-flex justify-content-center align-items-center gap-2 mt-4">
          <button
            className="btn btn-secondary btn-sm"
            disabled={!pagination.hasPrevPage}
            onClick={() => setCurrentPage(currentPage - 1)}
          >
            Previous
          </button>
          
          <span>
            Page {pagination.currentPage} of {pagination.totalPages}
          </span>
          
          <button
            className="btn btn-secondary btn-sm"
            disabled={!pagination.hasNextPage}
            onClick={() => setCurrentPage(currentPage + 1)}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default Tasks;
