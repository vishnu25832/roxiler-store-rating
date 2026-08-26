import { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/useAuth';
import AdminCreateUser from '../components/AdminCreateUser';
import AdminCreateStore from '../components/AdminCreateStore';

const API_URL = 'https://roxiler-store-rating-47np.onrender.com/api';

function AdminDashboard() {
  const { user, logout } = useAuth();

  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [stores, setStores] = useState([]);

  const [userSearch, setUserSearch] = useState('');
  const [storeSearch, setStoreSearch] = useState('');

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadDashboard = async () => {
    try {
      setLoading(true);
      setError('');

      const token = localStorage.getItem('token');

      const config = {
        headers: {
          Authorization: `Bearer ${token}`
        }
      };

      const [statsResponse, usersResponse, storesResponse] =
        await Promise.all([
          axios.get(`${API_URL}/admin/dashboard`, config),
          axios.get(`${API_URL}/admin/users`, config),
          axios.get(`${API_URL}/admin/stores`, config)
        ]);

      setStats(statsResponse.data.data);
      setUsers(usersResponse.data.data.users);
      setStores(storesResponse.data.data.stores);
    } catch (err) {
      console.error(err);

      setError(
        err.response?.data?.message ||
        'Failed to load dashboard'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let cancelled = false;

    const fetchDashboard = async () => {
      try {
        setLoading(true);
        setError('');

        const token = localStorage.getItem('token');

        const config = {
          headers: {
            Authorization: `Bearer ${token}`
          }
        };

        const [
          statsResponse,
          usersResponse,
          storesResponse
        ] = await Promise.all([
          axios.get(`${API_URL}/admin/dashboard`, config),
          axios.get(`${API_URL}/admin/users`, config),
          axios.get(`${API_URL}/admin/stores`, config)
        ]);

        if (cancelled) return;

        setStats(statsResponse.data.data);
        setUsers(usersResponse.data.data.users);
        setStores(storesResponse.data.data.stores);
      } catch (err) {
        if (cancelled) return;

        console.error(err);

        setError(
          err.response?.data?.message ||
          'Failed to load dashboard'
        );
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    fetchDashboard();

    return () => {
      cancelled = true;
    };
  }, []);

  const filteredUsers = users.filter((item) => {
    const search = userSearch.toLowerCase().trim();

    return (
      item.name?.toLowerCase().includes(search) ||
      item.email?.toLowerCase().includes(search) ||
      item.address?.toLowerCase().includes(search) ||
      item.role?.toLowerCase().includes(search)
    );
  });

  const filteredStores = stores.filter((item) => {
    const search = storeSearch.toLowerCase().trim();

    return (
      item.name?.toLowerCase().includes(search) ||
      item.email?.toLowerCase().includes(search) ||
      item.address?.toLowerCase().includes(search)
    );
  });

  if (loading) {
    return (
      <div style={styles.center}>
        Loading dashboard...
      </div>
    );
  }

  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <div>
          <h1 style={styles.title}>
            Admin Dashboard
          </h1>

          <p style={styles.subtitle}>
            Welcome, {user?.name}
          </p>
        </div>

        <button
          style={styles.logoutButton}
          onClick={logout}
        >
          Logout
        </button>
      </header>

      {error && (
        <div style={styles.error}>
          {error}
        </div>
      )}

      {/* Statistics */}
      <section style={styles.statsGrid}>
        <div style={styles.statCard}>
          <span style={styles.statLabel}>
            Total Users
          </span>

          <strong style={styles.statValue}>
            {stats?.totalUsers ?? 0}
          </strong>
        </div>

        <div style={styles.statCard}>
          <span style={styles.statLabel}>
            Normal Users
          </span>

          <strong style={styles.statValue}>
            {stats?.totalNormalUsers ?? 0}
          </strong>
        </div>

        <div style={styles.statCard}>
          <span style={styles.statLabel}>
            Store Owners
          </span>

          <strong style={styles.statValue}>
            {stats?.totalStoreOwners ?? 0}
          </strong>
        </div>

        <div style={styles.statCard}>
          <span style={styles.statLabel}>
            Total Stores
          </span>

          <strong style={styles.statValue}>
            {stats?.totalStores ?? 0}
          </strong>
        </div>

        <div style={styles.statCard}>
          <span style={styles.statLabel}>
            Total Ratings
          </span>

          <strong style={styles.statValue}>
            {stats?.totalRatings ?? 0}
          </strong>
        </div>
      </section>

      {/* Create User */}
      <AdminCreateUser
        onUserCreated={loadDashboard}
      />

      {/* Create Store */}
      <AdminCreateStore
        onStoreCreated={loadDashboard}
      />

      {/* Users */}
      <section style={styles.section}>
        <div style={styles.sectionHeader}>
          <h2>Users</h2>

          <input
            type="text"
            placeholder="Search users..."
            value={userSearch}
            onChange={(e) =>
              setUserSearch(e.target.value)
            }
            style={styles.search}
          />
        </div>

        <div style={styles.tableWrapper}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Name</th>
                <th style={styles.th}>Email</th>
                <th style={styles.th}>Address</th>
                <th style={styles.th}>Role</th>
              </tr>
            </thead>

            <tbody>
              {filteredUsers.map((item) => (
                <tr key={item.id}>
                  <td style={styles.td}>
                    {item.name}
                  </td>

                  <td style={styles.td}>
                    {item.email}
                  </td>

                  <td style={styles.td}>
                    {item.address}
                  </td>

                  <td style={styles.td}>
                    <span style={styles.role}>
                      {item.role}
                    </span>
                  </td>
                </tr>
              ))}

              {filteredUsers.length === 0 && (
                <tr>
                  <td
                    colSpan="4"
                    style={styles.empty}
                  >
                    No users found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Stores */}
      <section style={styles.section}>
        <div style={styles.sectionHeader}>
          <h2>Stores</h2>

          <input
            type="text"
            placeholder="Search stores..."
            value={storeSearch}
            onChange={(e) =>
              setStoreSearch(e.target.value)
            }
            style={styles.search}
          />
        </div>

        <div style={styles.tableWrapper}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Store</th>
                <th style={styles.th}>Email</th>
                <th style={styles.th}>Address</th>
                <th style={styles.th}>Owner</th>
                <th style={styles.th}>Rating</th>
                <th style={styles.th}>Ratings</th>
              </tr>
            </thead>

            <tbody>
              {filteredStores.map((store) => (
                <tr key={store.id}>
                  <td style={styles.td}>
                    {store.name}
                  </td>

                  <td style={styles.td}>
                    {store.email}
                  </td>

                  <td style={styles.td}>
                    {store.address}
                  </td>

                  <td style={styles.td}>
                    {store.owner?.name || '-'}
                  </td>

                  <td style={styles.td}>
                    ⭐ {store.averageRating}
                  </td>

                  <td style={styles.td}>
                    {store.totalRatings}
                  </td>
                </tr>
              ))}

              {filteredStores.length === 0 && (
                <tr>
                  <td
                    colSpan="6"
                    style={styles.empty}
                  >
                    No stores found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

const styles = {
  page: {
    minHeight: '100vh',
    background: '#f5f7fb',
    padding: '30px',
    fontFamily: 'Arial, sans-serif',
    color: '#1f2937'
  },

  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '30px'
  },

  title: {
    margin: 0,
    fontSize: '30px'
  },

  subtitle: {
    marginTop: '6px',
    color: '#6b7280'
  },

  logoutButton: {
    padding: '10px 18px',
    border: 'none',
    borderRadius: '8px',
    background: '#dc2626',
    color: '#fff',
    cursor: 'pointer'
  },

  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(5, 1fr)',
    gap: '16px',
    marginBottom: '30px'
  },

  statCard: {
    background: '#fff',
    padding: '22px',
    borderRadius: '12px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.06)'
  },

  statLabel: {
    display: 'block',
    color: '#6b7280',
    fontSize: '14px',
    marginBottom: '8px'
  },

  statValue: {
    fontSize: '28px'
  },

  section: {
    background: '#fff',
    borderRadius: '12px',
    padding: '22px',
    marginBottom: '25px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.06)'
  },

  sectionHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '18px'
  },

  search: {
    width: '280px',
    padding: '10px 12px',
    border: '1px solid #d1d5db',
    borderRadius: '8px'
  },

  tableWrapper: {
    overflowX: 'auto'
  },

  table: {
    width: '100%',
    borderCollapse: 'collapse'
  },

  th: {
    textAlign: 'left',
    padding: '12px',
    background: '#f9fafb',
    borderBottom: '1px solid #e5e7eb'
  },

  td: {
    padding: '12px',
    borderBottom: '1px solid #e5e7eb'
  },

  role: {
    padding: '5px 9px',
    borderRadius: '6px',
    background: '#eef2ff',
    fontSize: '12px'
  },

  empty: {
    textAlign: 'center',
    padding: '25px',
    color: '#6b7280'
  },

  error: {
    padding: '12px',
    marginBottom: '20px',
    background: '#fee2e2',
    color: '#991b1b',
    borderRadius: '8px'
  },

  center: {
    minHeight: '100vh',
    display: 'grid',
    placeItems: 'center',
    fontFamily: 'Arial, sans-serif'
  }
};

export default AdminDashboard;
