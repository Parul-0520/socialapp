import { useState, useContext } from 'react';
import { Card, CardContent, TextField, Button, Box, IconButton, Tooltip } from '@mui/material';
import PhotoCameraIcon from '@mui/icons-material/PhotoCamera';
import SentimentSatisfiedAltIcon from '@mui/icons-material/SentimentSatisfiedAlt';
import SendIcon from '@mui/icons-material/Send';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext.jsx';

export default function CreatePost({ onPostCreated }) {
  const [text, setText] = useState('');
  const [image, setImage] = useState('');
  const [showImageField, setShowImageField] = useState(false);
  const { token } = useContext(AuthContext);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        'https://socialapp-7xpb.onrender.com/api/posts',
        { text, image },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      onPostCreated(res.data);
      setText('');
      setImage('');
      setShowImageField(false);
    } catch (err) {
      alert(err.response?.data?.message || 'Error creating post');
    }
  };

  const handleEmojiClick = () => {
    setText((prev) => prev + " 😊");
  };

  return (
    <Card sx={{ marginBottom: 3, borderRadius: '16px', boxShadow: '0px 4px 12px rgba(0,0,0,0.03)', border: '1px solid', borderColor: 'divider', backgroundColor: 'background.paper' }}>
      <CardContent sx={{ p: 2, '&:last-child': { pb: 2 } }}>
        <Box component="form" onSubmit={handleSubmit}>
          <TextField
            fullWidth
            placeholder="What's on your mind?"
            multiline
            rows={2}
            value={text}
            onChange={(e) => setText(e.target.value)}
            variant="standard"
            InputProps={{ disableUnderline: true }}
            sx={{ mb: 2, px: 1, fontSize: '1.1rem', color: 'text.primary' }}
          />
          
          {showImageField && (
            <TextField
              fullWidth
              placeholder="Paste Image URL here..."
              size="small"
              value={image}
              onChange={(e) => setImage(e.target.value)}
              sx={{ marginBottom: 2, '& .MuiOutlinedInput-root': { borderRadius: '8px' } }}
            />
          )}

          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', pt: 1, borderTop: '1px solid', borderColor: 'divider' }}>
            <Box>
              <Tooltip title="Add image URL">
                <IconButton color="primary" onClick={() => setShowImageField(!showImageField)}>
                  <PhotoCameraIcon />
                </IconButton>
              </Tooltip>
              <Tooltip title="Insert Emoji">
                <IconButton sx={{ color: '#cca43b' }} onClick={handleEmojiClick}>
                  <SentimentSatisfiedAltIcon />
                </IconButton>
              </Tooltip>
            </Box>
            <Button 
              type="submit" 
              variant="contained" 
              disabled={!text && !image} 
              endIcon={<SendIcon />}
              sx={{ borderRadius: '24px', textTransform: 'none', px: 3, fontWeight: 'bold' }}
            >
              Post
            </Button>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
}