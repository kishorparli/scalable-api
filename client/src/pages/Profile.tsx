import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useAuth } from '../context/AuthContext';
import { usersAPI } from '../services/api';
import { Edit, Save, User as UserIcon, Mail, Shield, Calendar } from 'lucide-react';
import toast from 'react-hot-toast';

const Profile: React.FC = () => {
  const { user, logout } = useAuth();
  const [loading, setLoading] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue
  } = useForm<{ name: string }>();

  React.useEffect(() => {
    if (user) {
      setValue('name', user.name);
    }
  }, [user, setValue]);

  const onSubmit = async (data: { name: string }) => {
    if (!user) return;

    setLoading(true);
    try {
      await usersAPI.updateUser(user._id, { name: data.name });
      toast.success('Profile updated successfully');
      setIsEditing(false);
      // Refresh the page to get updated user data
      window.location.reload();
    } catch (error: any) {
      toast.error('Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (!user) {
    return (
      <div className="loading">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1>Profile</h1>
        <button
          onClick={logout}
          className="btn btn-danger"
        >
          Logout
        </button>
      </div>

      <div className="d-flex gap-4" style={{ flexWrap: 'wrap' }}>
        <div className="card" style={{ flex: '1', minWidth: '300px' }}>
          <div className="card-header">
            <div className="d-flex justify-content-between align-items-center">
              <h2 className="card-title">Personal Information</h2>
              {!isEditing && (
                <button
                  onClick={() => setIsEditing(true)}
                  className="btn btn-secondary btn-sm"
                >
                  <Edit size={16} style={{ marginRight: '8px' }} />
                  Edit
                </button>
              )}
            </div>
          </div>

          {isEditing ? (
            <form onSubmit={handleSubmit(onSubmit)}>
              <div className="form-group">
                <label className="form-label">Name</label>
                <input
                  type="text"
                  className={`form-control ${errors.name ? 'is-invalid' : ''}`}
                  {...register('name', {
                    required: 'Name is required',
                    minLength: {
                      value: 2,
                      message: 'Name must be at least 2 characters'
                    },
                    maxLength: {
                      value: 50,
                      message: 'Name cannot exceed 50 characters'
                    }
                  })}
                />
                {errors.name && (
                  <div className="alert alert-danger" style={{ marginTop: '8px', padding: '8px' }}>
                    {errors.name.message}
                  </div>
                )}
              </div>

              <div className="d-flex justify-content-end gap-3">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setIsEditing(false)}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={loading}
                >
                  <Save size={16} style={{ marginRight: '8px' }} />
                  {loading ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </form>
          ) : (
            <div>
              <div className="d-flex align-items-center gap-3 mb-3">
                <UserIcon size={20} style={{ color: '#666' }} />
                <div>
                  <strong>Name:</strong>
                  <p style={{ margin: 0, marginTop: '4px' }}>{user.name}</p>
                </div>
              </div>

              <div className="d-flex align-items-center gap-3 mb-3">
                <Mail size={20} style={{ color: '#666' }} />
                <div>
                  <strong>Email:</strong>
                  <p style={{ margin: 0, marginTop: '4px' }}>{user.email}</p>
                </div>
              </div>

              <div className="d-flex align-items-center gap-3 mb-3">
                <Shield size={20} style={{ color: '#666' }} />
                <div>
                  <strong>Role:</strong>
                  <p style={{ margin: 0, marginTop: '4px' }}>
                    <span className={`priority-badge ${user.role === 'admin' ? 'priority-high' : 'priority-medium'}`}>
                      {user.role}
                    </span>
                  </p>
                </div>
              </div>

              <div className="d-flex align-items-center gap-3 mb-3">
                <div style={{ width: '20px', height: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <div style={{ 
                    width: '12px', 
                    height: '12px', 
                    borderRadius: '50%', 
                    backgroundColor: user.isActive ? '#28a745' : '#dc3545' 
                  }}></div>
                </div>
                <div>
                  <strong>Status:</strong>
                  <p style={{ margin: 0, marginTop: '4px' }}>
                    <span className={`status-badge ${user.isActive ? 'status-completed' : 'status-pending'}`}>
                      {user.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="card" style={{ flex: '1', minWidth: '300px' }}>
          <div className="card-header">
            <h2 className="card-title">Account Information</h2>
          </div>

          <div>
            <div className="d-flex align-items-center gap-3 mb-3">
              <Calendar size={20} style={{ color: '#666' }} />
              <div>
                <strong>Member Since:</strong>
                <p style={{ margin: 0, marginTop: '4px' }}>{formatDate(user.createdAt)}</p>
              </div>
            </div>

            {user.lastLogin && (
              <div className="d-flex align-items-center gap-3 mb-3">
                <Calendar size={20} style={{ color: '#666' }} />
                <div>
                  <strong>Last Login:</strong>
                  <p style={{ margin: 0, marginTop: '4px' }}>{formatDate(user.lastLogin)}</p>
                </div>
              </div>
            )}

            <div className="d-flex align-items-center gap-3 mb-3">
              <Calendar size={20} style={{ color: '#666' }} />
              <div>
                <strong>Last Updated:</strong>
                <p style={{ margin: 0, marginTop: '4px' }}>{formatDate(user.updatedAt)}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="card mt-4">
        <div className="card-header">
          <h2 className="card-title">Account Actions</h2>
        </div>
        <div className="d-flex gap-3">
          <button
            onClick={logout}
            className="btn btn-danger"
          >
            Logout
          </button>
          <div className="alert alert-warning" style={{ margin: 0, flex: 1 }}>
            <strong>Note:</strong> Password changes and account deletion are not available in this demo version.
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
