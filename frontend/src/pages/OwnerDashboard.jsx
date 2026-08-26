import { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/useAuth';

const API_URL = 'https://roxiler-store-rating-47np.onrender.com/api';

function OwnerDashboard() {
  const { user, logout } = useAuth();

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;

    const loadDashboard = async () => {
      try {
        const token = localStorage.getItem('token');

        const response = await axios.get(
          `${API_URL}/owner/dashboard`,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        if (!cancelled) {
          setData(response.data.data);
        }
      } catch (err) {
        console.error(err);

        if (!cancelled) {
          setError(
            err.response?.data?.message ||
            'Failed to load owner dashboard'
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    loadDashboard();

    return () => {
      cancelled = true;
    };
  }, []);

  if (loading) {
    return (
      <div style={styles.center}>
        Loading dashboard...
      </div>
    );
  }

  if (error) {
    return (
      <div style={styles.center}>
        <div style={styles.error}>
          {error}
        </div>
      </div>
    );
  }

  const store = data?.store;
  const ratings = data?.ratings || [];

  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <div>
          <h1 style={styles.title}>
            Store Owner Dashboard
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

      <section style={styles.storeCard}>
        <div>
          <h2 style={styles.storeName}>
            {store?.name}
          </h2>

          <p style={styles.storeDetail}>
            📧 {store?.email}
          </p>

          <p style={styles.storeDetail}>
            📍 {store?.address}
          </p>
        </div>
      </section>

      <section style={styles.statsGrid}>
        <div style={styles.statCard}>
          <span style={styles.statLabel}>
            Average Rating
          </span>

          <strong style={styles.ratingValue}>
            ⭐ {data?.averageRating ?? 0}
          </strong>
        </div>

        <div style={styles.statCard}>
          <span style={styles.statLabel}>
            Total Ratings
          </span>

          <strong style={styles.statValue}>
            {data?.totalRatings ?? 0}
          </strong>
        </div>
      </section>

      <section style={styles.section}>
        <div style={styles.sectionHeader}>
          <h2>Customer Ratings</h2>

          <span style={styles.count}>
            {ratings.length} rating
            {ratings.length !== 1 ? 's' : ''}
          </span>
        </div>

        <div style={styles.tableWrapper}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Customer</th>
                <th style={styles.th}>Email</th>
                <th style={styles.th}>Rating</th>
                <th style={styles.th}>Date</th>
              </tr>
            </thead>

            <tbody>
              {ratings.map((rating) => (
                <tr key={rating.id}>
                  <td style={styles.td}>
                    {rating.user?.name || '-'}
                  </td>

                  <td style={styles.td}>
                    {rating.user?.email || '-'}
                  </td>

                  <td style={styles.td}>
                    <span style={styles.ratingBadge}>
                      ⭐ {rating.value}/5
                    </span>
                  </td>

                  <td style={styles.td}>
                    {new Date(
                      rating.createdAt
                    ).toLocaleDateString()}
                  </td>
                </tr>
              ))}

              {ratings.length === 0 && (
                <tr>
                  <td
                    colSpan="4"
                    style={styles.empty}
                  >
                    No ratings have been submitted yet.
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

  storeCard: {
    background: '#111827',
    color: '#fff',
    borderRadius: '12px',
    padding: '25px',
    marginBottom: '20px'
  },

  storeName: {
    margin: '0 0 15px',
    fontSize: '24px'
  },

  storeDetail: {
    margin: '7px 0',
    color: '#d1d5db'
  },

  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '16px',
    marginBottom: '25px'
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
    fontSize: '30px'
  },

  ratingValue: {
    fontSize: '30px'
  },

  section: {
    background: '#fff',
    borderRadius: '12px',
    padding: '22px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.06)'
  },

  sectionHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '18px'
  },

  count: {
    color: '#6b7280',
    fontSize: '14px'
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

  ratingBadge: {
    padding: '6px 10px',
    borderRadius: '6px',
    background: '#fef3c7',
    fontSize: '13px'
  },

  empty: {
    textAlign: 'center',
    padding: '30px',
    color: '#6b7280'
  },

  error: {
    padding: '15px',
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

export default OwnerDashboard;
