import { useState, useEffect, useContext } from 'react';
import { Container, Box, Typography, CircularProgress, Button, Chip } from '@mui/material';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext.jsx';
import CreatePost from '../components/CreatePost.jsx';
import PostCard from '../components/PostCard.jsx';

export default function Feed() {
  const [posts, setPosts] = useState([]);
  const [filteredPosts, setFilteredPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [activeFilter, setActiveFilter] = useState('All Post');
  const { token } = useContext(AuthContext);

  const fetchInitialPosts = async () => {
    try {
      const res = await axios.get('https://socialapp-7xpb.onrender.com/api/posts?page=1&limit=5');
      setPosts(res.data);
      setFilteredPosts(res.data);
      if (res.data.length < 5) setHasMore(false);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInitialPosts();
  }, []);

  useEffect(() => {
    let result = [...posts];
    if (activeFilter === 'Most Liked') {
      result.sort((a, b) => b.likes.length - a.likes.length);
    } else if (activeFilter === 'Most Commented') {
      result.sort((a, b) => b.comments.length - a.comments.length);
    } else if (activeFilter === 'For You') {
      result = result.filter(post => post.text && post.text.length > 2);
    }
    setFilteredPosts(result);
  }, [activeFilter, posts]);

  const loadMorePosts = async () => {
    if (loadingMore) return;
    setLoadingMore(true);
    const nextPage = page + 1;
    try {
      const res = await axios.get(`https://socialapp-7xpb.onrender.com/api/posts?page=${nextPage}&limit=5`);
      if (res.data.length === 0) {
        setHasMore(false);
      } else {
        setPosts((prevPosts) => [...prevPosts, ...res.data]);
        setPage(nextPage);
        if (res.data.length < 5) setHasMore(false);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingMore(false);
    }
  };

  const handlePostCreated = (newPost) => {
    setPosts([newPost, ...posts]);
  };

  const handleUpdatePost = (updatedPost) => {
    setPosts(posts.map((post) => (post._id === updatedPost._id ? updatedPost : post)));
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '80vh' }}>
        <CircularProgress color="primary" />
      </Box>
    );
  }

  return (
    <Container maxWidth="sm" sx={{ mt: 3, mb: 6 }}>
      {token && <CreatePost onPostCreated={handlePostCreated} />}
      
      <Box sx={{ display: 'flex', gap: 1, overflowX: 'auto', pb: 2, mb: 1, '&::-webkit-scrollbar': { display: 'none' } }}>
        {['All Post', 'For You', 'Most Liked', 'Most Commented'].map((filterName) => (
          <Chip 
            key={filterName}
            label={filterName} 
            color={activeFilter === filterName ? "primary" : "default"}
            variant={activeFilter === filterName ? "filled" : "outlined"} 
            clickable 
            onClick={() => setActiveFilter(filterName)} 
            sx={{ 
              bgcolor: activeFilter === filterName ? 'primary.main' : 'background.paper',
              color: 'text.primary',
              borderColor: 'divider',
              fontWeight: activeFilter === filterName ? 600 : 400
            }} 
          />
        ))}
      </Box>

      {filteredPosts.length === 0 ? (
        <Typography align="center" color="text.secondary" sx={{ mt: 4 }}>No posts match this filter.</Typography>
      ) : (
        <>
          {filteredPosts.map((post) => (
            <PostCard key={post._id} post={post} onUpdatePost={handleUpdatePost} />
          ))}
          
          {hasMore && activeFilter === 'All Post' && (
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}>
              <Button 
                variant="contained" 
                color="secondary" 
                onClick={loadMorePosts} 
                disabled={loadingMore}
                sx={{ borderRadius: '24px', textTransform: 'none', fontWeight: 'bold', px: 4 }}
              >
                {loadingMore ? 'Loading More...' : 'Load More'}
              </Button>
            </Box>
          )}
        </>
      )}
    </Container>
  );
}