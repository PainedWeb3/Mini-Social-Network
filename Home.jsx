import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { logout } from '../features/auth/authSlice';
import { apiRequest } from '../utils/api';

export default function Home() {
  const { isAuthenticated, user } = useSelector(state => state.auth);
  const [posts, setPosts] = useState([]);
  const [text, setText] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    if (!isAuthenticated) return;

    const fetchPosts = async () => {
      try {
        const { data } = await apiRequest(
          '/posts?_sort=createdAt:desc&_limit=50&populate=user'
        );
        setPosts(data);
      } catch (err) {
        setError(err.message);
      }
    };
    fetchPosts();
  }, [isAuthenticated]);

  const handleCreatePost = async e => {
    e.preventDefault();
    if (!text.trim()) return;
    try {
      await apiRequest('/posts', {
        method: 'POST',
        body: { data: { text, user: user.id } },
      });
      setText('');
      // Refresh posts (or add optimistically)
      const { data } = await apiRequest('/posts?_sort=createdAt:desc&populate=user');
      setPosts(data);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleLike = async post => {
    const likes = post.attributes.likes ?? 0;
    const likedBy = post.attributes.users_likes || [];
    const alreadyLiked = likedBy.includes(user.id);

    const newLikes = alreadyLiked ? likes - 1 : likes + 1;
    const newUsersLikes = alreadyLiked
      ? likedBy.filter(id => id !== user.id)
      : [...likedBy, user.id];

    try {
      await apiRequest(`/posts/${post.id}`, {
        method: 'PUT',
        body: { data: { likes: newLikes, users_likes: newUsersLikes } },
      });
      // Refresh or update local state
      setPosts(prev =>
        prev.map(p =>
          p.id === post.id ? { ...p, attributes: { ...p.attributes, likes: newLikes, users_likes: newUsersLikes } } : p
        )
      );
    } catch (err) {
      alert(err.message);
    }
  };

  const handleDelete = async id => {
    if (!window.confirm('Delete this post?')) return;
    try {
      await apiRequest(`/posts/${id}`, { method: 'DELETE' });
      setPosts(prev => prev.filter(p => p.id !== id));
    } catch (err) {
      alert(err.message);
    }
  };

  if (!isAuthenticated) {
    return <h2>Welcome to My Social Network. Sign up or log in to post and see content.</h2>;
  }

  return (
    <div>
      <h2>Home</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}

      <form onSubmit={handleCreatePost}>
        <textarea
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder="What's happening?"
          rows={3}
        />
        <button type="submit">Post</button>
      </form>

      <div>
        {posts.map(post => {
          const attr = post.attributes;
          const author = attr.user?.data?.attributes;
          const isOwn = attr.user?.data?.id === user.id;
          return (
            <div key={post.id} style={{ border: '1px solid #ccc', margin: '10px', padding: '10px' }}>
              <strong
                style={{ cursor: 'pointer' }}
                onClick={() => navigate(`/user/${author?.username}`)}
              >
                {author?.username || 'Unknown'}
              </strong>
              <p>{attr.text}</p>
              <small>
                Likes: {attr.likes ?? 0} • {new Date(attr.createdAt).toLocaleString()}
              </small>
              <div>
                <button onClick={() => handleLike(post)}>
                  {attr.users_likes?.includes(user.id) ? 'Unlike' : 'Like'}
                </button>
                {isOwn && <button onClick={() => handleDelete(post.id)}>Delete</button>}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}