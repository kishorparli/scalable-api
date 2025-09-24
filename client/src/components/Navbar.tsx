import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, User, Users, CheckSquare, Plus, Home } from 'lucide-react';

const Navbar: React.FC = () => {
  const { user, logout } = useAuth();
  const location = useLocation();

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <nav className="navbar">
      <div className="container">
        <div className="d-flex justify-content-between align-items-center">
          <Link to="/dashboard" className="navbar-brand">
            <CheckSquare size={24} style={{ marginRight: '8px' }} />
            Task Manager
          </Link>
          
          <div className="d-flex align-items-center gap-3">
            <ul className="navbar-nav">
              <li>
                <Link 
                  to="/dashboard" 
                  className={isActive('/dashboard') ? 'active' : ''}
                >
                  <Home size={16} style={{ marginRight: '4px' }} />
                  Dashboard
                </Link>
              </li>
              <li>
                <Link 
                  to="/tasks" 
                  className={isActive('/tasks') ? 'active' : ''}
                >
                  <CheckSquare size={16} style={{ marginRight: '4px' }} />
                  Tasks
                </Link>
              </li>
              <li>
                <Link 
                  to="/tasks/new" 
                  className={isActive('/tasks/new') ? 'active' : ''}
                >
                  <Plus size={16} style={{ marginRight: '4px' }} />
                  New Task
                </Link>
              </li>
              {user?.role === 'admin' && (
                <li>
                  <Link 
                    to="/users" 
                    className={isActive('/users') ? 'active' : ''}
                  >
                    <Users size={16} style={{ marginRight: '4px' }} />
                    Users
                  </Link>
                </li>
              )}
            </ul>
            
            <div className="d-flex align-items-center gap-2">
              <Link 
                to="/profile" 
                className="btn btn-secondary btn-sm"
              >
                <User size={16} style={{ marginRight: '4px' }} />
                {user?.name}
              </Link>
              <button 
                onClick={logout}
                className="btn btn-danger btn-sm"
              >
                <LogOut size={16} style={{ marginRight: '4px' }} />
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
