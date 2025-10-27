import React from 'react';
import { LinearProgress, Box } from '@mui/material';

const Loader = () => {
  return (
    <Box sx={{ width: '100%', my: 2 }}>
      <LinearProgress />
    </Box>
  );
};

export default Loader;
