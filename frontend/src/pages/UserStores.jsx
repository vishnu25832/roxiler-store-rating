import { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/useAuth';

const API_URL = 'https://roxiler-store-rating-47np.onrender.com/api';

function UserStores() {
  const { user, logout } = useAuth();

  const [stores, setStores] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [ratingLoading, setRatingLoading] = useState(null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    let mounted = true;

    const fetchStores = async () => {
      try {
        const token = localStorage.getItem('token');

        const response = await axios.get(
          `${API_URL}/user/stores`,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        if (mounted) {
          setStores(response.data.data.stores);
        }
      } catch (err) {
        console.error(err);

        if (mounted) {
          setError(
            err.response?.data?.message ||
            'Failed to load stores'
          );
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    fetchStores();

    return () => {
      mounted = false;
    };
  }, []);

  const loadStores = async () => {
    try {
      setLoading(true);
      setError('');

      const token = localStorage.getItem('token');

      const response = await axios.get(
        `${API_URL}/user/stores`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setStores(response.data.data.stores);
    } catch (err) {
      console.error(err);

      setError(
        err.response?.data?.message ||
        'Failed to load stores'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleRating = async (storeId, value) => {
    try {
      setRatingLoading(storeId);
      setError('');
      setMessage('');

      const token = localStorage.getItem('token');

      const response = await axios.post(
        `${API_URL}/user/stores/${storeId}/rating`,
        { value },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setMessage(
        response.data.message ||
        'Rating submitted successfully'
      );

      await loadStores();
    } catch (err) {
      console.error(err);

      setError(
        err.response?.data?.message ||
        'Failed to submit rating'
      );
    } finally {
      setRatingLoading(null);
    }
  };

  const filteredStores = stores.filter((store) => {
    const query = search.toLowerCase().trim();

    return (
      store.name?.toLowerCase().includes(query) ||
      store.address?.toLowerCase().includes(query)
    );
  });

  if (loading) {
    return (
      <div style={styles.center}>
        Loading stores...
      </div>
    );
  }

  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <div>
          <h1 style={styles.title}>
            Store Ratings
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

      <section style={styles.section}>
        <div style={styles.sectionHeader}>
          <h2 style={styles.heading}>
            Available Stores
          </h2>

          <input
            type="text"
            placeholder="Search by name or address..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={styles.search}
          />
        </div>

        <div style={styles.tableWrapper}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>
                  Store
                </th>

                <th style={styles.th}>
                  Email
                </th>

                <th style={styles.th}>
                  Address
                </th>

                <th style={styles.th}>
                  Average Rating
                </th>

                <th style={styles.th}>
                  Your Rating
                </th>

                <th style={styles.th}>
                  Rate Store
                </th>
              </tr>
            </thead>

            <tbody>
              {filteredStores.map((store) => (
                <tr key={store.id}>
                  <td style={styles.td}>
                    <strong>
                      {store.name}
                    </strong>
                  </td>

                  <td style={styles.td}>
                    {store.email}
                  </td>

                  <td style={styles.td}>
                    {store.address}
                  </td>

                  <td style={styles.td}>
                    <strong>
                      ★ {store.averageRating}
                    </strong>

                    <span style={styles.ratingCount}>
                      ({store.totalRatings})
                    </span>
                  </td>

                  <td style={styles.td}>
                    {store.userRating
                      ? `★ ${store.userRating}/5`
                      : 'Not rated'}
                  </td>

                  <td style={styles.td}>
                    <div style={styles.ratingButtons}>
                      {[1, 2, 3, 4, 5].map((value) => (
                        <button
                          key={value}
                          type="button"
                          disabled={
                            ratingLoading === store.id
                          }
                          onClick={() =>
                            handleRating(
                              store.id,
                              value
                            )
                          }
                          style={{
                            ...styles.ratingButton,
                            ...(store.userRating === value
                              ? styles.selectedRating
                              : {})
                          }}
                        >
                          {value}
                        </button>
                      ))}
                    </div>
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
    marginBottom: '20px'
  },

  heading: {
    margin: 0
  },

  search: {
    width: '300px',
    padding: '10px 12px',
    border: '1px solid #d1d5db',
    borderRadius: '8px',
    outline: 'none'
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
    padding: '14px 12px',
    borderBottom: '1px solid #e5e7eb',
    verticalAlign: 'middle'
  },

  ratingCount: {
    marginLeft: '6px',
    color: '#6b7280',
    fontSize: '13px'
  },

  ratingButtons: {
    display: 'flex',
    gap: '5px'
  },

  ratingButton: {
    width: '32px',
    height: '32px',
    border: '1px solid #d1d5db',
    borderRadius: '6px',
    background: '#fff',
    cursor: 'pointer',
    fontWeight: '600'
  },

  selectedRating: {
    background: '#111827',
    color: '#fff',
    borderColor: '#111827'
  },

  success: {
    padding: '12px',
    marginBottom: '20px',
    background: '#dcfce7',
    color: '#166534',
    borderRadius: '8px'
  },

  error: {
    padding: '12px',
    marginBottom: '20px',
    background: '#fee2e2',
    color: '#991b1b',
    borderRadius: '8px'
  },

  empty: {
    textAlign: 'center',
    padding: '30px',
    color: '#6b7280'
  },

  center: {
    minHeight: '100vh',
    display: 'grid',
    placeItems: 'center',
    fontFamily: 'Arial, sans-serif'
  }
};

export default UserStores;
