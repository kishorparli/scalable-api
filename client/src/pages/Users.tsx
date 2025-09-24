import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import { usersAPI } from '../services/api';
import { User, PaginationInfo } from '../types';
import { Users as UsersIcon, UserCheck, UserX, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';

const Users: React.FC = () => {
  const { user } = useAuth();
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState<PaginationInfo | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState({
    role: '',
    isActive: ''
  });

  const fetchUsers = useCallback(async () => {
    try {
      setLoading(true);
      const params: any = {
        page: currentPage,
        limit: 10
      };

      if (filters.role) params.role = filters.role;
      if (filters.isActive !== '') params.isActive = filters.isActive === 'true';

      const response = await usersAPI.getUsers(params);
      setUsers(response.data.data.users);
      setPagination(response.data.data.pagination);
    } catch (error: any) {
      toast.error('Failed to load users');
    } finally {
      setLoading(false);
    }
  }, [currentPage, filters]);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const handleDeactivate = async (userId: string) => {
    if (!window.confirm('Are you sure you want to deactivate this user?')) {
      return;
    }

    try {
      await usersAPI.deactivateUser(userId);
      toast.success('User deactivated successfully');
      fetchUsers();
    } catch (error: any) {
      toast.error('Failed to deactivate user');
    }
  };

  const handleActivate = async (userId: string) => {
    try {
      await usersAPI.activateUser(userId);
      toast.success('User activated successfully');
      fetchUsers();
    } catch (error: any) {
      toast.error('Failed to activate user');
    }
  };

  const handleDelete = async (userId: string) => {
    if (!window.confirm('Are you sure you want to delete this user? This action cannot be undone.')) {
      return;
    }

    try {
      await usersAPI.deleteUser(userId);
      toast.success('User deleted successfully');
      fetchUsers();
    } catch (error: any) {
      toast.error('Failed to delete user');
    }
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
        <h1>User Management</h1>
      </div>

      {/* Filters */}
      <div className="card mb-4">
        <div className="d-flex gap-3 align-items-center" style={{ flexWrap: 'wrap' }}>
          <div className="d-flex align-items-center gap-2">
            <select
              className="form-select"
              value={filters.role}
              onChange={(e) => handleFilterChange('role', e.target.value)}
              style={{ width: '150px' }}
            >
              <option value="">All Roles</option>
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          <div className="d-flex align-items-center gap-2">
            <select
              className="form-select"
              value={filters.isActive}
              onChange={(e) => handleFilterChange('isActive', e.target.value)}
              style={{ width: '150px' }}
            >
              <option value="">All Status</option>
              <option value="true">Active</option>
              <option value="false">Inactive</option>
            </select>
          </div>
        </div>
      </div>

      {/* Users List */}
      <div className="card">
        {users.length === 0 ? (
          <div className="text-center" style={{ padding: '40px' }}>
            <UsersIcon size={48} style={{ color: '#ccc', marginBottom: '16px' }} />
            <h3>No users found</h3>
            <p>No users match your current filters.</p>
          </div>
        ) : (
          <div>
            {users.map((userData) => (
              <div key={userData._id} className="d-flex justify-content-between align-items-center" 
                   style={{ padding: '20px', borderBottom: '1px solid #eee' }}>
                <div className="d-flex align-items-center gap-3" style={{ flex: 1 }}>
                  <div style={{ flex: 1 }}>
                    <div className="d-flex align-items-center gap-2 mb-2">
                      <h4 style={{ margin: 0, fontSize: '16px' }}>{userData.name}</h4>
                      <span className={`status-badge ${userData.isActive ? 'status-completed' : 'status-pending'}`}>
                        {userData.isActive ? 'Active' : 'Inactive'}
                      </span>
                      <span className={`priority-badge ${userData.role === 'admin' ? 'priority-high' : 'priority-medium'}`}>
                        {userData.role}
                      </span>
                    </div>
                    
                    <div className="d-flex align-items-center gap-4" style={{ fontSize: '12px', color: '#666' }}>
                      <span>{userData.email}</span>
                      <span>Joined: {formatDate(userData.createdAt)}</span>
                      {userData.lastLogin && (
                        <span>Last login: {formatDate(userData.lastLogin)}</span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="d-flex align-items-center gap-2">
                  {userData.isActive ? (
                    <button
                      onClick={() => handleDeactivate(userData._id)}
                      className="btn btn-warning btn-sm"
                      title="Deactivate user"
                    >
                      <UserX size={14} />
                    </button>
                  ) : (
                    <button
                      onClick={() => handleActivate(userData._id)}
                      className="btn btn-success btn-sm"
                      title="Activate user"
                    >
                      <UserCheck size={14} />
                    </button>
                  )}
                  
                  {userData._id !== user?._id && (
                    <button
                      onClick={() => handleDelete(userData._id)}
                      className="btn btn-danger btn-sm"
                      title="Delete user"
                    >
                      <Trash2 size={14} />
                    </button>
                  )}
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

export default Users;
