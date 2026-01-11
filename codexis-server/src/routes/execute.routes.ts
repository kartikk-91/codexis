import express from 'express';
import axios from 'axios';

const router = express.Router();

router.post('/execute', async (req, res) => {
  const { language, code, stdin } = req.body;

  if (!language || !code) {
    return res.status(400).json({ error: 'Language and code are required.' });
  }

  try {
    const response = await axios.post('https://emkc.org/api/v2/piston/execute', {
      language,
      version: '*', 
      files: [
        {
          name: 'main',
          content: code,
        },
      ],
      stdin: stdin || '',
    });

    return res.status(200).json(response.data);
  } catch (error: any) {
    console.error('Piston Error:', error.response?.data || error.message);
    return res.status(500).json({ error: 'Failed to execute code.' });
  }
});

export default router;
