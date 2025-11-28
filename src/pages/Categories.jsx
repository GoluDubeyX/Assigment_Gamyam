import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import {
  Typography,
  Grid,
  Card,
  CardContent,
  Box,
  Chip,
  CircularProgress
} from '@mui/material';
import { Category as CategoryIcon } from '@mui/icons-material';
import { fetchCategories } from '../store/productSlice';

function Categories() {
  const dispatch = useDispatch();
  const { categories, items, loading } = useSelector((state) => state.products);

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  const getCategoryCounts = () => {
    const counts = {};
    items.forEach(product => {
      counts[product.category] = (counts[product.category] || 0) + 1;
    });
    return counts;
  };

  const categoryCounts = getCategoryCounts();

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Product Categories
      </Typography>
      <Typography variant="body1" color="textSecondary" sx={{ mb: 4 }}>
        Browse products by category
      </Typography>

      <Grid container spacing={3}>
        {categories.map((category, index) => {
          const categoryName = typeof category === 'string' ? category : category.name || category.slug;
          const productCount = categoryCounts[categoryName] || 0;
          
          return (
            <Grid item key={index} size={{ xs: 12, sm: 6, md: 4 }}>
              <Card 
                component={Link}
                to={`/products?category=${categoryName}`}
                sx={{ 
                  textDecoration: 'none',
                  transition: 'transform 0.2s',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                  }
                }}
              >
                <CardContent>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <CategoryIcon color="primary" sx={{ mr: 2 }} />
                    <Typography variant="h6" component="div">
                      {categoryName.charAt(0).toUpperCase() + categoryName.slice(1).replace(/-/g, ' ')}
                    </Typography>
                  </Box>
                  <Chip 
                    label={`${productCount} products`} 
                    color="primary" 
                    variant="outlined"
                  />
                </CardContent>
              </Card>
            </Grid>
          );
        })}
      </Grid>
    </Box>
  );
}

export default Categories;