import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { api } from "../services/api";
import styles from "../styles/SignIn.module.scss";

const SignIn = () => {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();
  const { login } = useAuth();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Xóa lỗi khi user nhập
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }

    // Xóa message khi user thay đổi input
    if (message) {
      setMessage("");
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.username.trim()) {
      newErrors.username = "Username is required";
    }

    if (!formData.password.trim()) {
      newErrors.password = "Password is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      setMessage("All field is required!");
      return;
    }

    setIsLoading(true);

    try {
      const userData = await api.login(formData);
      login(userData);
      setMessage("Signin successfully!");

      // Sau 1s điều hướng về home
      setTimeout(() => {
        navigate("/");
      }, 1000);
    } catch (error) {
      setMessage("Account incorrect!");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={styles.signinContainer}>
      <div className={styles.signinCard}>
        <div className={styles.logo}>
          <img src="/images/ic-logo.png" alt="Logo" />
        </div>

        <h2>Sign In</h2>

        <form onSubmit={handleSubmit} className={styles.signinForm}>
          <div className={styles.formGroup}>
            <label htmlFor="username">Username</label>
            <input
              type="text"
              id="username"
              name="username"
              value={formData.username}
              onChange={handleChange}
              className={errors.username ? styles.error : ""}
              placeholder="Enter username"
            />
            {errors.username && (
              <span className={styles.errorText}>{errors.username}</span>
            )}
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className={errors.password ? styles.error : ""}
              placeholder="Enter password"
            />
            {errors.password && (
              <span className={styles.errorText}>{errors.password}</span>
            )}
          </div>

          {message && (
            <div
              className={`${styles.message} ${
                message.includes("successfully") ? styles.success : styles.error
              }`}
            >
              {message}
            </div>
          )}

          <button
            type="submit"
            className={styles.signinButton}
            disabled={isLoading}
          >
            {isLoading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <div className={styles.footer}>
          <p>Demo account: larry / larry123</p>
        </div>
      </div>
    </div>
  );
};

export default SignIn;
