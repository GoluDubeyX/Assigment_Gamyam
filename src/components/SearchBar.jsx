import React from 'react';
import { TextField, Box } from '@mui/material';
import { Search } from '@mui/icons-material';

const SearchBar = ({ searchTerm, onSearchChange }) => {
  return (
    <Box sx={{ mb: 2 }}>
      <TextField
        fullWidth
        variant="outlined"
        placeholder="Search products by name..."
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
        InputProps={{
          startAdornment: <Search sx={{ color: 'text.secondary', mr: 1 }} />
        }}
        sx={{
          '& .MuiOutlinedInput-root': {
            borderRadius: 2,
          }
        }}
      />
    </Box>
  );
};

export default SearchBar;