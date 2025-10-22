import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { api } from '../services/api';
import styles from '../styles/UserDetail.module.scss';

const UserDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  useEffect(() => {
    fetchUser();
  }, [id]);

  const fetchUser = async () => {
    try {
      setLoading(true);
      const userData = await api.getUserById(id);
      setUser(userData);
    } catch (error) {
      console.error('Error fetching user:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    try {
      await api.deleteUser(id);
      setShowDeleteModal(false);
      navigate('/');
    } catch (error) {
      console.error('Error deleting user:', error);
    }
  };

  if (loading) {
    return (
      <div className={styles.loading}>
        <div className={styles.spinner}></div>
        <p>Loading user details...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className={styles.error}>
        <h2>User not found</h2>
        <p>The user you're looking for doesn't exist.</p>
        <Link to="/" className={styles.backLink}>← Back to Users</Link>
      </div>
    );
  }

  return (
    <div className={styles.userDetailPage}>
      <div className={styles.container}>
        <div className={styles.header}>
          <button 
            onClick={() => navigate('/')} 
            className={styles.backButton}
          >
            ← Back to Users
          </button>
          <h1>User Details</h1>
        </div>

        <div className={styles.userCard}>
          <div className={styles.userHeader}>
            <div className={styles.avatarSection}>
              <img 
                src={user.avatar} 
                alt={user.username} 
                className={styles.avatar}
              />
            </div>
            <div className={styles.userInfo}>
              <h2>{user.username}</h2>
              <div className={styles.roleBadge}>
                <span className={`${styles.role} ${styles[user.role]}`}>
                  {user.role}
                </span>
              </div>
            </div>
          </div>

          <div className={styles.userDetails}>
            <div className={styles.detailRow}>
              <div className={styles.detailLabel}>ID:</div>
              <div className={styles.detailValue}>{user.id}</div>
            </div>
            
            <div className={styles.detailRow}>
              <div className={styles.detailLabel}>Username:</div>
              <div className={styles.detailValue}>{user.username}</div>
            </div>
            
            <div className={styles.detailRow}>
              <div className={styles.detailLabel}>Role:</div>
              <div className={styles.detailValue}>
                <span className={`${styles.role} ${styles[user.role]}`}>
                  {user.role}
                </span>
              </div>
            </div>
            
            <div className={styles.detailRow}>
              <div className={styles.detailLabel}>Department:</div>
              <div className={styles.detailValue}>{user.department}</div>
            </div>
            
            <div className={styles.detailRow}>
              <div className={styles.detailLabel}>Address:</div>
              <div className={styles.detailValue}>{user.address}</div>
            </div>
          </div>

          <div className={styles.actions}>
            <Link 
              to={`/users/${user.id}/edit`} 
              className={styles.editButton}
            >
              <img src="/images/ic-edit.png" alt="Edit" />
              Edit User
            </Link>
            
            <button 
              onClick={() => setShowDeleteModal(true)}
              className={styles.deleteButton}
            >
              <img src="/images/ic-trash.png" alt="Delete" />
              Delete User
            </button>
          </div>
        </div>

        {showDeleteModal && (
          <div className={styles.modalOverlay}>
            <div className={styles.modal}>
              <h3>Confirm Delete</h3>
              <p>Are you sure you want to delete user "{user.username}"?</p>
              <p className={styles.warning}>This action cannot be undone.</p>
              <div className={styles.modalActions}>
                <button 
                  onClick={() => setShowDeleteModal(false)}
                  className={styles.cancelButton}
                >
                  Cancel
                </button>
                <button 
                  onClick={handleDelete}
                  className={styles.deleteButton}
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserDetail;
