import { useState } from 'react';
import axios from 'axios';
const API_URL = 'https://roxiler-store-rating-47np.onrender.com/api';

function AdminCreateUser({ onUserCreated }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    address: '',
    role: 'NORMAL_USER'
  });

  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage('');
    setError('');
    setLoading(true);

    try {
      const token = localStorage.getItem('token');

      const response = await axios.post(
        `${API_URL}/admin/users`,
        form,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setMessage(response.data.message || 'User created successfully');

      setForm({
        name: '',
        email: '',
        password: '',
        address: '',
        role: 'NORMAL_USER'
      });

      if (onUserCreated) {
        onUserCreated();
      }
    } catch (err) {
      console.error(err);

      setError(
        err.response?.data?.message ||
        'Failed to create user'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section style={styles.section}>
      <h2 style={styles.heading}>Create User</h2>

      {message && (
        <div style={styles.success}>
          {message}
        </div>
      )}

      {error && (
        <div style={styles.error}>
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} style={styles.form}>
        <div style={styles.field}>
          <label>Name</label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Enter name (20-60 characters)"
            required
          />
        </div>

        <div style={styles.field}>
          <label>Email</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Enter email"
            required
          />
        </div>

        <div style={styles.field}>
          <label>Password</label>
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            placeholder="8-16 characters"
            minLength={8}
            maxLength={16}
            required
          />
        </div>

        <div style={styles.field}>
          <label>Address</label>
          <textarea
            name="address"
            value={form.address}
            onChange={handleChange}
            placeholder="Enter address"
            maxLength={400}
            required
          />
        </div>

        <div style={styles.field}>
          <label>Role</label>
          <select
            name="role"
            value={form.role}
            onChange={handleChange}
          >
            <option value="NORMAL_USER">Normal User</option>
            <option value="STORE_OWNER">Store Owner</option>
            <option value="ADMIN">Admin</option>
          </select>
        </div>

        <button
          type="submit"
          disabled={loading}
          style={styles.button}
        >
          {loading ? 'Creating...' : 'Create User'}
        </button>
      </form>
    </section>
  );
}

const styles = {
  section: {
    background: '#fff',
    borderRadius: '12px',
    padding: '22px',
    marginBottom: '25px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.06)'
  },

  heading: {
    marginTop: 0,
    marginBottom: '18px'
  },

  form: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '16px'
  },

  field: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px'
  },

  input: {
    padding: '10px'
  },

  success: {
    padding: '10px',
    marginBottom: '15px',
    background: '#dcfce7',
    color: '#166534',
    borderRadius: '8px'
  },

  error: {
    padding: '10px',
    marginBottom: '15px',
    background: '#fee2e2',
    color: '#991b1b',
    borderRadius: '8px'
  },

  button: {
    gridColumn: '1 / -1',
    padding: '11px',
    border: 'none',
    borderRadius: '8px',
    background: '#111827',
    color: '#fff',
    cursor: 'pointer'
  }
};

export default AdminCreateUser;