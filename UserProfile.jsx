// In UserProfile.jsx
const { username } = useParams();
const [profile, setProfile] = useState(null);
const [posts, setPosts] = useState([]);

useEffect(() => {
  const fetchUser = async () => {
    try {
      // This requires public "find" on users – do only for school project!
      const { data } = await apiRequest(`/users?filters[username][$eq]=${username}&populate=*`);
      if (data.length === 0) throw new Error('User not found');
      const u = data[0];
      setProfile(u);

      const { data: userPosts } = await apiRequest(
        `/posts?filters[user][id][$eq]=${u.id}&_sort=createdAt:desc&populate=user`
      );
      setPosts(userPosts);
    } catch (err) {
      setError(err.message);
    }
  };
  fetchUser();
}, [username]);