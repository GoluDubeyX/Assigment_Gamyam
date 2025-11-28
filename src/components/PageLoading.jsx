import React from 'react';
import { Box, LinearProgress, Typography } from '@mui/material';

const PageLoading = () => {
  return (
    <Box sx={{ width: '100%', p: 2 }}>
      <Typography variant="h6" gutterBottom>
        Loading page...
      </Typography>
      <LinearProgress />
    </Box>
  );
};

export default PageLoading;