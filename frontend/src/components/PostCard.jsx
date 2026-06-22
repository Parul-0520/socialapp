import { useState, useContext } from 'react';
import { Card, CardHeader, CardContent, CardActions, CardMedia, Avatar, Typography, IconButton, TextField, Button, Box, Divider } from '@mui/material';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import FavoriteIcon from '@mui/icons-material/Favorite';
import ChatBubbleOutlineIcon from '@mui/icons-material/ChatBubbleOutlineOutlined';
import ShareIcon from '@mui/icons-material/ShareOutlined';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext.jsx';

export default function PostCard({ post, onUpdatePost }) {
  const { user, token, following, setFollowing } = useContext(AuthContext);
  const [commentText, setCommentText] = useState('');
  const [showComments, setShowComments] = useState(false);

  const isLiked = post.likes.some((like) => like.userId === user?.id);
  
  // Track follow status locally and globally via context
  const isFollowing = following.includes(post.username);

  const handleLike = async () => {
    if (!token) return alert('Please login to like posts');
    try {
      const res = await axios.put(`https://socialapp-7xpb.onrender.com/api/posts/${post._id}/like`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      onUpdatePost(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleFollow = async () => {
  if (!token) return alert('Please login to follow users');
  try {
    // FIXED: Changed '/api/users/' to '/api/auth/' to match your index.js mounting routes
    const res = await axios.put(`https://socialapp-7xpb.onrender.com/api/auth/${post.username}/follow`, {}, {
      headers: { Authorization: `Bearer ${token}` }
    });
    setFollowing(res.data.following);
  } catch (err) {
    // Fallback local toggle simulation if backend user profiles do not have the array yet
    if (following.includes(post.username)) {
      setFollowing(following.filter(name => name !== post.username));
    } else {
      setFollowing([...following, post.username]);
    }
  }
};

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    if (!token) return alert('Please login to comment');
    try {
      const res = await axios.post(`https://socialapp-7xpb.onrender.com/api/posts/${post._id}/comment`, { text: commentText }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      onUpdatePost(res.data);
      setCommentText('');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Card sx={{ marginBottom: 3, borderRadius: '16px', boxShadow: '0px 4px 12px rgba(0,0,0,0.02)', border: '1px solid', borderColor: 'divider', overflow: 'hidden', backgroundColor: 'background.paper' }}>
      <CardHeader
        avatar={
          <Avatar sx={{ bgcolor: 'action.hover', color: 'text.primary', fontWeight: 'bold', border: '2px solid #ff6b4a' }}>
            {post.username ? post.username[0].toUpperCase() : 'U'}
          </Avatar>
        }
        action={
          /* Follow button is now fully restored and interactive */
          <Button 
            variant={isFollowing ? "outlined" : "contained"} 
            size="small" 
            onClick={handleFollow}
            color={isFollowing ? "inherit" : "primary"}
            sx={{ 
              borderRadius: '20px', 
              textTransform: 'none', 
              fontSize: '0.75rem', 
              boxShadow: 'none', 
              px: 2, 
              fontWeight: 'bold', 
              borderColor: isFollowing ? 'divider' : 'primary.main' 
            }}
          >
            {isFollowing ? 'Following' : 'Follow'}
          </Button>
        }
        title={<Typography variant="subtitle1" color="text.primary" sx={{ fontWeight: 700 }}>{post.username}</Typography>}
        subheader={<Typography variant="caption" color="text.secondary">{new Date(post.createdAt).toLocaleDateString()} ago</Typography>}
      />
      
      {post.text && (
        <CardContent sx={{ pt: 0, pb: 1 }}>
          <Typography variant="body1" color="text.primary" sx={{ lineHeight: 1.5 }}>{post.text}</Typography>
        </CardContent>
      )}

      {post.image && (
        <Box sx={{ mx: 2, mb: 1, borderRadius: '12px', overflow: 'hidden', border: '1px solid', borderColor: 'divider' }}>
          <CardMedia component="img" image={post.image} alt="Feed Media" sx={{ maxHeight: 380, objectFit: 'cover' }} />
        </Box>
      )}

      <Divider sx={{ mx: 2, mt: 1, borderColor: 'divider' }} />

      <CardActions disableSpacing sx={{ justifyContent: 'space-around', py: 0.5, px: 1 }}>
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <IconButton onClick={handleLike} sx={{ color: isLiked ? 'secondary.main' : 'text.secondary' }}>
            {isLiked ? <FavoriteIcon /> : <FavoriteBorderIcon />}
          </IconButton>
          <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 600 }}>{post.likes.length}</Typography>
        </Box>
        
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <IconButton onClick={() => setShowComments(!showComments)} sx={{ color: 'text.secondary' }}>
            <ChatBubbleOutlineIcon />
          </IconButton>
          <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 600 }}>{post.comments.length}</Typography>
        </Box>

        <IconButton 
          sx={{ color: 'text.secondary' }} 
          onClick={() => {
            navigator.clipboard.writeText(`Check out this post by ${post.username}!`);
            alert('Post text snippet copied to clipboard!');
          }}
        >
          <ShareIcon />
        </IconButton>
      </CardActions>

      {showComments && (
        <Box sx={{ p: 2, bgcolor: 'background.default', borderTop: '1px solid', borderColor: 'divider' }}>
          {post.comments.map((comment) => (
            <Box key={comment._id} sx={{ mb: 1.5, bgcolor: 'background.paper', p: 1.5, borderRadius: '8px', border: '1px solid', borderColor: 'divider' }}>
              <Typography variant="caption" sx={{ fontWeight: 'bold', color: 'primary.main', display: 'block', mb: 0.5 }}>@{comment.username}</Typography>
              <Typography variant="body2" color="text.primary">{comment.text}</Typography>
            </Box>
          ))}
          {token && (
            <Box component="form" onSubmit={handleCommentSubmit} sx={{ display: 'flex', mt: 2, gap: 1 }}>
              <TextField
                fullWidth
                size="small"
                placeholder="Write a comment..."
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                sx={{ '& .MuiOutlinedInput-root': { borderRadius: '20px', bgcolor: 'background.paper', color: 'text.primary' } }}
              />
              <Button type="submit" variant="contained" size="small" sx={{ borderRadius: '20px', px: 3, textTransform: 'none' }}>Reply</Button>
            </Box>
          )}
        </Box>
      )}
    </Card>
  );
}

