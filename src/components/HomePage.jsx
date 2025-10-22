import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { api } from "../services/api";
import Pagination from "./Pagination";
import styles from "../styles/HomePage.module.scss";

const HomePage = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [pageSize, setPageSize] = useState(10);
  const [totalPages, setTotalPages] = useState(0);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [userToDelete, setUserToDelete] = useState(null);

  useEffect(() => {
    fetchUsers();
  }, [currentPage, pageSize]);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      console.log(
        `🔄 Fetching users for page ${currentPage}, size ${pageSize}`
      );

      const response = await api.getUsers(currentPage, pageSize);
      console.log("📋 HomePage received:", response);

      setUsers(response.data);
      setTotalCount(response.totalCount);
      setTotalPages(response.totalPages);

      // Ensure current page is valid
      if (response.currentPage !== currentPage) {
        console.log(
          `🔄 Updating current page from ${currentPage} to ${response.currentPage}`
        );
        setCurrentPage(response.currentPage);
      }
    } catch (error) {
      console.error("❌ Error fetching users:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.deleteUser(id);
      setShowDeleteModal(false);
      setUserToDelete(null);
      fetchUsers();
    } catch (error) {
      console.error("Error deleting user:", error);
    }
  };

  const confirmDelete = (user) => {
    setUserToDelete(user);
    setShowDeleteModal(true);
  };

  const handlePageChange = (page) => {
    console.log(`📄 Changing to page ${page}`);
    setCurrentPage(page);
  };

  const handlePageSizeChange = (size) => {
    console.log(`📏 Changing page size to ${size}`);
    setPageSize(parseInt(size));
    setCurrentPage(1); // Reset to first page when changing size
  };

  if (loading) {
    return (
      <div className={styles.loading}>
        <div className={styles.spinner}></div>
        <p>Loading users...</p>
      </div>
    );
  }

  return (
    <div className={styles.homePage}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1>User Management</h1>
          <Link to="/users/new" className={styles.addButton}>
            <img src="/images/ic-edit.png" alt="Add" />
            Add New User
          </Link>
        </div>

        <div className={styles.controls}>
          <div className={styles.pageSizeControl}>
            <label>Show:</label>
            <select
              value={pageSize}
              onChange={(e) => handlePageSizeChange(e.target.value)}
            >
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={15}>15</option>
              <option value={20}>20</option>
            </select>
            <span>users per page</span>
          </div>
        </div>

        <div className={styles.tableContainer}>
          <table className={styles.usersTable}>
            <thead>
              <tr>
                <th>ID</th>
                <th>Avatar</th>
                <th>Username</th>
                <th>Role</th>
                <th>Department</th>
                <th>Address</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id}>
                  <td>{user.id}</td>
                  <td>
                    <img
                      src={user.avatar}
                      alt={user.username}
                      className={styles.avatar}
                    />
                  </td>
                  <td>{user.username}</td>
                  <td>
                    <span className={`${styles.role} ${styles[user.role]}`}>
                      {user.role}
                    </span>
                  </td>
                  <td>{user.department}</td>
                  <td>{user.address}</td>
                  <td className={styles.actions}>
                    <Link
                      to={`/users/${user.id}`}
                      className={styles.actionButton}
                      title="View Details"
                    >
                      <img src="/images/ic-eye.png" alt="View" />
                    </Link>
                    <Link
                      to={`/users/${user.id}/edit`}
                      className={styles.actionButton}
                      title="Edit"
                    >
                      <img src="/images/ic-edit.png" alt="Edit" />
                    </Link>
                    <button
                      onClick={() => confirmDelete(user)}
                      className={styles.actionButton}
                      title="Delete"
                    >
                      <img src="/images/ic-trash.png" alt="Delete" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Debug info before Pagination */}

        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
          totalItems={totalCount}
          itemsPerPage={pageSize}
        />

        {/* Debug info */}
        <div
          style={{
            marginTop: "20px",
            padding: "10px",
            background: "#f8f9fa",
            borderRadius: "5px",
            fontSize: "12px",
            color: "#666",
          }}
        >
          <strong>Debug Info:</strong> Page {currentPage} of {totalPages},{" "}
          {users.length} users shown, {totalCount} total users
        </div>

        {showDeleteModal && (
          <div className={styles.modalOverlay}>
            <div className={styles.modal}>
              <h3>Confirm Delete</h3>
              <p>
                Are you sure you want to delete user "{userToDelete.username}"?
              </p>
              <div className={styles.modalActions}>
                <button
                  onClick={() => setShowDeleteModal(false)}
                  className={styles.cancelButton}
                >
                  Cancel
                </button>
                <button
                  onClick={() => handleDelete(userToDelete.id)}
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

export default HomePage;
