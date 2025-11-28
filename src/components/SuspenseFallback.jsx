import React from 'react';
import { 
  Box, 
  Skeleton, 
  Card, 
  CardContent, 
  Grid,
  Typography 
} from '@mui/material';

export const ProductCardSkeleton = () => (
  <Card sx={{ height: '100%' }}>
    <Skeleton variant="rectangular" height={200} />
    <CardContent>
      <Skeleton variant="text" height={32} sx={{ mb: 1 }} />
      <Skeleton variant="text" height={24} width="60%" />
      <Box sx={{ display: 'flex', gap: 1, my: 2 }}>
        <Skeleton variant="rounded" width={80} height={24} />
        <Skeleton variant="rounded" width={80} height={24} />
      </Box>
      <Skeleton variant="text" height={20} />
      <Skeleton variant="text" height={20} />
      <Skeleton variant="text" height={20} width="80%" />
    </CardContent>
  </Card>
);

export const ProductListSkeleton = () => (
  <Box>
    <Skeleton variant="rectangular" height={56} sx={{ mb: 1 }} />
    
    {[...Array(5)].map((_, index) => (
      <Box key={index} sx={{ display: 'flex', gap: 2, mb: 2, p: 2 }}>
        <Skeleton variant="circular" width={40} height={40} />
        <Box sx={{ flex: 1 }}>
          <Skeleton variant="text" height={24} />
          <Skeleton variant="text" height={16} width="80%" />
        </Box>
        <Skeleton variant="text" width={60} height={24} />
        <Skeleton variant="text" width={80} height={24} />
        <Skeleton variant="text" width={60} height={24} />
      </Box>
    ))}
  </Box>
);

const SuspenseFallback = ({ type = 'page' }) => {
  if (type === 'card') {
    return (
      <Grid container spacing={3}>
        {[...Array(8)].map((_, index) => (
          <Grid key={index} item size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
            <ProductCardSkeleton />
          </Grid>
        ))}
      </Grid>
    );
  }

  if (type === 'list') {
    return <ProductListSkeleton />;
  }

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>
        <Skeleton width="60%" />
      </Typography>
      
      <Box sx={{ mb: 4 }}>
        <Skeleton variant="text" height={40} sx={{ mb: 2 }} />
        <Skeleton variant="rectangular" height={100} />
      </Box>

      <Grid container spacing={3}>
        {[...Array(6)].map((_, index) => (
          <Grid key={index} item size={{ xs: 12, sm: 6, md: 4 }}>
            <ProductCardSkeleton />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default SuspenseFallback;