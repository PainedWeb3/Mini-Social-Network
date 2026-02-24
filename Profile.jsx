import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setUser } from '../features/auth/authSlice';
import { apiRequest } from '../utils/api';

export default function Profile() {
  const { user } = useSelector(state => state.auth);
  const [form, setForm] = useState({ username: '', description: '' });
  const [error, setError] = useState('');
  const dispatch = useDispatch();

  useEffect(() => {
    if (user) {
      setForm({ username: user.username || '', description: user.description || '' });
    }
  }, [user]);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const { data: updated } = await apiRequest(`/users/${user.id}`, {
        method: 'PUT',
        body: { data: form },
      });
      dispatch(setUser(updated));
      alert('Profile updated');
    } catch (err) {
      setError(err.message);
    }
  };

  if (!user) return <p>Loading...</p>;

  return (
    <div>
      <h2>Your Profile</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <p>Username: {user.username}</p>
      <p>Description: {user.description || 'No description'}</p>

      <form onSubmit={handleSubmit}>
        <input name="username" value={form.username} onChange={handleChange} placeholder="New username" />
        <textarea name="description" value={form.description} onChange={handleChange} placeholder="Description" />
        <button type="submit">Save</button>
      </form>
    </div>
  );
}