import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { tasksAPI, usersAPI } from '../services/api';
import { Task, TaskFormData, User } from '../types';
import { ArrowLeft, Save } from 'lucide-react';
import toast from 'react-hot-toast';

const TaskForm: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const isEdit = !!id;
  const [loading, setLoading] = useState(false);
  const [users, setUsers] = useState<User[]>([]);
  const [, setTask] = useState<Task | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue
  } = useForm<TaskFormData>();

  const fetchTask = useCallback(async () => {
    try {
      const response = await tasksAPI.getTask(id!);
      const taskData = response.data.data;
      setTask(taskData);
      
      // Set form values
      setValue('title', taskData.title);
      setValue('description', taskData.description || '');
      setValue('status', taskData.status);
      setValue('priority', taskData.priority);
      setValue('dueDate', taskData.dueDate ? taskData.dueDate.split('T')[0] : '');
      setValue('assignedTo', taskData.assignedTo?._id || '');
      setValue('tags', taskData.tags);
    } catch (error: any) {
      toast.error('Failed to load task');
      navigate('/tasks');
    }
  }, [id, setValue, navigate]);

  useEffect(() => {
    fetchUsers();
    if (isEdit) {
      fetchTask();
    }
  }, [id, isEdit, fetchTask]);

  const fetchUsers = async () => {
    try {
      const response = await usersAPI.getUsers({ limit: 100 });
      setUsers(response.data.data.users);
    } catch (error) {
      console.error('Failed to fetch users');
    }
  };


  const onSubmit = async (data: TaskFormData) => {
    setLoading(true);
    try {
      const taskData = {
        ...data,
        tags: data.tags ? data.tags.map((tag: string) => tag.trim()).filter((tag: string) => tag) : [],
        dueDate: data.dueDate ? new Date(data.dueDate).toISOString() : undefined
      };

      if (isEdit) {
        await tasksAPI.updateTask(id!, taskData);
        toast.success('Task updated successfully');
      } else {
        await tasksAPI.createTask(taskData);
        toast.success('Task created successfully');
      }
      
      navigate('/tasks');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to save task');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="d-flex align-items-center gap-3 mb-4">
        <button
          onClick={() => navigate('/tasks')}
          className="btn btn-secondary btn-sm"
        >
          <ArrowLeft size={16} style={{ marginRight: '8px' }} />
          Back to Tasks
        </button>
        <h1>{isEdit ? 'Edit Task' : 'Create New Task'}</h1>
      </div>

      <div className="card">
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="d-flex gap-3" style={{ flexWrap: 'wrap' }}>
            <div style={{ flex: '2', minWidth: '300px' }}>
              <div className="form-group">
                <label className="form-label">Title *</label>
                <input
                  type="text"
                  className={`form-control ${errors.title ? 'is-invalid' : ''}`}
                  placeholder="Enter task title"
                  {...register('title', {
                    required: 'Title is required',
                    minLength: {
                      value: 1,
                      message: 'Title must be at least 1 character'
                    },
                    maxLength: {
                      value: 100,
                      message: 'Title cannot exceed 100 characters'
                    }
                  })}
                />
                {errors.title && (
                  <div className="alert alert-danger" style={{ marginTop: '8px', padding: '8px' }}>
                    {errors.title.message}
                  </div>
                )}
              </div>

              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea
                  className={`form-control ${errors.description ? 'is-invalid' : ''}`}
                  placeholder="Enter task description"
                  rows={4}
                  {...register('description', {
                    maxLength: {
                      value: 500,
                      message: 'Description cannot exceed 500 characters'
                    }
                  })}
                />
                {errors.description && (
                  <div className="alert alert-danger" style={{ marginTop: '8px', padding: '8px' }}>
                    {errors.description.message}
                  </div>
                )}
              </div>

              <div className="form-group">
                <label className="form-label">Tags</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter tags separated by commas"
                  {...register('tags')}
                />
                <small className="text-muted">Separate multiple tags with commas</small>
              </div>
            </div>

            <div style={{ flex: '1', minWidth: '250px' }}>
              <div className="form-group">
                <label className="form-label">Status</label>
                <select
                  className="form-select"
                  {...register('status')}
                >
                  <option value="pending">Pending</option>
                  <option value="in-progress">In Progress</option>
                  <option value="completed">Completed</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Priority</label>
                <select
                  className="form-select"
                  {...register('priority')}
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Due Date</label>
                <input
                  type="date"
                  className="form-control"
                  {...register('dueDate')}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Assign To</label>
                <select
                  className="form-select"
                  {...register('assignedTo')}
                >
                  <option value="">Select user</option>
                  {users.map((user) => (
                    <option key={user._id} value={user._id}>
                      {user.name} ({user.email})
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="d-flex justify-content-end gap-3 mt-4">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => navigate('/tasks')}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading}
            >
              <Save size={16} style={{ marginRight: '8px' }} />
              {loading ? 'Saving...' : (isEdit ? 'Update Task' : 'Create Task')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskForm;
