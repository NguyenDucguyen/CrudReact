import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { api } from '../services/api';
import styles from '../styles/UserForm.module.scss';

const UserForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = Boolean(id);
  
  const [formData, setFormData] = useState({
    username: '',
    department: '',
    address: '',
    role: '',
    avatar: ''
  });
  
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (isEditing) {
      fetchUser();
    }
  }, [id]);

  const fetchUser = async () => {
    try {
      setInitialLoading(true);
      const user = await api.getUserById(id);
      setFormData({
        username: user.username || '',
        department: user.department || '',
        address: user.address || '',
        role: user.role || '',
        avatar: user.avatar || ''
      });
    } catch (error) {
      console.error('Error fetching user:', error);
      setMessage('Error loading user data');
    } finally {
      setInitialLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user types
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
    
    // Clear message when user types
    if (message) {
      setMessage('');
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.username.trim()) {
      newErrors.username = 'Username is required';
    }
    
    if (!formData.department.trim()) {
      newErrors.department = 'Department is required';
    }
    
    if (!formData.address.trim()) {
      newErrors.address = 'Address is required';
    }
    
    if (!formData.role.trim()) {
      newErrors.role = 'Role is required';
    }
    
    if (!formData.avatar.trim()) {
      newErrors.avatar = 'Avatar URL is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      setMessage('Please fill in all required fields');
      return;
    }
    
    setLoading(true);
    setMessage('');
    
    try {
      if (isEditing) {
        await api.updateUser(id, formData);
        setMessage('User updated successfully!');
      } else {
        await api.createUser(formData);
        setMessage('User created successfully!');
      }
      
      // Navigate after 1.5 seconds to show success message
      setTimeout(() => {
        navigate('/');
      }, 1500);
      
    } catch (error) {
      console.error('Error saving user:', error);
      setMessage(`Error: ${error.message || 'Failed to save user'}`);
    } finally {
      setLoading(false);
    }
  };

  if (initialLoading) {
    return (
      <div className={styles.loading}>
        <div className={styles.spinner}></div>
        <p>Loading user...</p>
      </div>
    );
  }

  return (
    <div className={styles.userFormPage}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1>{isEditing ? 'Edit User' : 'Create New User'}</h1>
          <button 
            onClick={() => navigate('/')} 
            className={styles.backButton}
          >
            ← Back to Users
          </button>
        </div>

        {message && (
          <div className={`${styles.message} ${message.includes('successfully') ? styles.success : styles.error}`}>
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit} className={styles.userForm}>
          <div className={styles.formRow}>
            <div className={styles.formGroup}>
              <label htmlFor="username">Username *</label>
            <input
              type="text"
                id="username"
              name="username"
                value={formData.username}
                onChange={handleChange}
                className={errors.username ? styles.error : ''}
                placeholder="Enter username"
              />
              {errors.username && <span className={styles.errorText}>{errors.username}</span>}
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="department">Department *</label>
              <select
                id="department"
                name="department"
                value={formData.department}
                onChange={handleChange}
                className={errors.department ? styles.error : ''}
              >
                <option value="">Select department</option>
                <option value="IT">IT</option>
                <option value="HR">HR</option>
                <option value="Sales">Sales</option>
                <option value="Marketing">Marketing</option>
                <option value="Finance">Finance</option>
                <option value="Operations">Operations</option>
              </select>
              {errors.department && <span className={styles.errorText}>{errors.department}</span>}
            </div>
          </div>

          <div className={styles.formRow}>
            <div className={styles.formGroup}>
              <label htmlFor="address">Address *</label>
              <input
                type="text"
                id="address"
                name="address"
                value={formData.address}
                onChange={handleChange}
                className={errors.address ? styles.error : ''}
                placeholder="Enter address"
              />
              {errors.address && <span className={styles.errorText}>{errors.address}</span>}
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="role">Role *</label>
            <select
                id="role"
              name="role"
                value={formData.role}
                onChange={handleChange}
                className={errors.role ? styles.error : ''}
              >
                <option value="">Select role</option>
                <option value="admin">Admin</option>
                <option value="manager">Manager</option>
                <option value="user">User</option>
                <option value="developer">Developer</option>
              <option value="tester">Tester</option>
            </select>
              {errors.role && <span className={styles.errorText}>{errors.role}</span>}
          </div>
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="avatar">Avatar URL *</label>
            <input
              type="url"
              id="avatar"
              name="avatar"
              value={formData.avatar}
              onChange={handleChange}
              className={errors.avatar ? styles.error : ''}
              placeholder="Enter avatar URL (e.g., https://via.placeholder.com/150)"
            />
            {errors.avatar && <span className={styles.errorText}>{errors.avatar}</span>}
            
            {formData.avatar && (
              <div className={styles.avatarPreview}>
                <img src={formData.avatar} alt="Avatar preview" />
              </div>
            )}
          </div>

          <div className={styles.formActions}>
            <button 
              type="button" 
              onClick={() => navigate('/')}
              className={styles.cancelButton}
            >
              Cancel
            </button>
            <button 
              type="submit" 
              className={styles.submitButton}
              disabled={loading}
            >
              {loading ? 'Saving...' : (isEditing ? 'Update User' : 'Create User')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UserForm;
