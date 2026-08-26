import { useEffect, useState } from 'react';
import axios from 'axios';

const API_URL = 'https://roxiler-store-rating-47np.onrender.com/api';

function AdminCreateStore({ onStoreCreated }) {
  const [owners, setOwners] = useState([]);

  const [form, setForm] = useState({
    name: '',
    email: '',
    address: '',
    ownerId: ''
  });

  const [loadingOwners, setLoadingOwners] = useState(true);
  const [loading, setLoading] = useState(false);

  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const loadOwners = async () => {
    try {
      const token = localStorage.getItem('token');

      const response = await axios.get(
        `${API_URL}/admin/users?role=STORE_OWNER`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setOwners(response.data.data.users);
    } catch (err) {
      console.error(err);

      setError(
        err.response?.data?.message ||
        'Failed to load store owners'
      );
    } finally {
      setLoadingOwners(false);
    }
  };

  useEffect(() => {
    let mounted = true;

    const fetchOwners = async () => {
      try {
        const token = localStorage.getItem('token');

        const response = await axios.get(
          `${API_URL}/admin/users?role=STORE_OWNER`,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        if (mounted) {
          setOwners(response.data.data.users);
        }
      } catch (err) {
        console.error(err);

        if (mounted) {
          setError(
            err.response?.data?.message ||
            'Failed to load store owners'
          );
        }
      } finally {
        if (mounted) {
          setLoadingOwners(false);
        }
      }
    };

    fetchOwners();

    return () => {
      mounted = false;
    };
  }, []);

  const handleChange = (e) => {
    setForm((previousForm) => ({
      ...previousForm,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage('');
    setError('');
    setLoading(true);

    try {
      const token = localStorage.getItem('token');

      const response = await axios.post(
        `${API_URL}/admin/stores`,
        form,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setMessage(
        response.data.message ||
        'Store created successfully'
      );

      setForm({
        name: '',
        email: '',
        address: '',
        ownerId: ''
      });

      await loadOwners();

      if (onStoreCreated) {
        await onStoreCreated();
      }
    } catch (err) {
      console.error(err);

      setError(
        err.response?.data?.message ||
        'Failed to create store'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section style={styles.section}>
      <h2 style={styles.heading}>Create Store</h2>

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
          <label>Store Name</label>

          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Enter store name"
            required
          />
        </div>

        <div style={styles.field}>
          <label>Store Email</label>

          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Enter store email"
            required
          />
        </div>

        <div style={styles.field}>
          <label>Address</label>

          <textarea
            name="address"
            value={form.address}
            onChange={handleChange}
            placeholder="Enter store address"
            required
          />
        </div>

        <div style={styles.field}>
          <label>Store Owner</label>

          <select
            name="ownerId"
            value={form.ownerId}
            onChange={handleChange}
            required
            disabled={loadingOwners}
          >
            <option value="">
              {loadingOwners
                ? 'Loading owners...'
                : 'Select store owner'}
            </option>

            {owners.map((owner) => (
              <option
                key={owner.id}
                value={owner.id}
              >
                {owner.name} — {owner.email}
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          disabled={
            loading ||
            loadingOwners ||
            owners.length === 0
          }
          style={styles.button}
        >
          {loading ? 'Creating...' : 'Create Store'}
        </button>
      </form>

      {!loadingOwners && owners.length === 0 && (
        <p style={styles.warning}>
          No STORE_OWNER accounts exist. Create a Store Owner
          from the Create User form first.
        </p>
      )}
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

  warning: {
    marginTop: '15px',
    color: '#92400e',
    background: '#fef3c7',
    padding: '10px',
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

export default AdminCreateStore;