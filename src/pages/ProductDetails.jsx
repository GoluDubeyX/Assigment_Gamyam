import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import {
  Card,
  CardContent,
  Typography,
  Box,
  Button,
  Grid,
  Chip,
  Avatar,
  Rating,
  Divider
} from '@mui/material';
import { ArrowBack, Edit, ShoppingCart } from '@mui/icons-material';

function ProductDetails() {
  const { id } = useParams();
  const { items, localProducts } = useSelector((state) => state.products);
  
  const allProducts = [...localProducts, ...items];
  const product = allProducts.find(p => p.id.toString() === id);

  if (!product) {
    return (
      <Box textAlign="center" py={8}>
        <Typography variant="h4" gutterBottom>
          Product Not Found
        </Typography>
        <Typography variant="body1" color="textSecondary" gutterBottom>
          The product you're looking for doesn't exist.
        </Typography>
        <Button 
          component={Link} 
          to="/products" 
          variant="contained" 
          startIcon={<ArrowBack />}
          sx={{ mt: 2 }}
        >
          Back to Products
        </Button>
      </Box>
    );
  }

  return (
    <Box>
      <Button 
        component={Link} 
        to="/products" 
        startIcon={<ArrowBack />}
        sx={{ mb: 3 }}
      >
        Back to Products
      </Button>

      <Grid container spacing={4}>
        <Grid item size={{ xs: 12, md: 6 }}>
          <Card>
            <Box
              component="img"
              src={product.thumbnail}
              alt={product.title}
              sx={{
                width: '100%',
                height: 400,
                objectFit: 'cover'
              }}
            />
          </Card>
        </Grid>

        <Grid item size={{ xs: 12, md: 6 }}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                <Chip 
                  label={product.isLocal ? "Local Product" : "API Product"} 
                  color={product.isLocal ? "secondary" : "primary"} 
                />
                <Chip label={product.category} color="default" />
              </Box>

              <Typography variant="h4" gutterBottom>
                {product.title}
              </Typography>

              <Typography variant="h3" color="primary" gutterBottom>
                ${product.price}
                {product.discountPercentage && (
                  <Typography 
                    variant="h6" 
                    color="error" 
                    component="span" 
                    sx={{ ml: 2 }}
                  >
                    {product.discountPercentage}% OFF
                  </Typography>
                )}
              </Typography>

              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Rating value={product.rating} precision={0.1} readOnly />
                <Typography variant="body2" sx={{ ml: 1 }}>
                  {product.rating} ({product.reviews || 'No'} reviews)
                </Typography>
              </Box>

              <Box sx={{ mb: 3 }}>
                <Chip
                  label={`Stock: ${product.stock}`}
                  color={product.stock > 50 ? 'success' : product.stock > 10 ? 'warning' : 'error'}
                  sx={{ mr: 1 }}
                />
                {product.brand && (
                  <Chip label={`Brand: ${product.brand}`} variant="outlined" />
                )}
              </Box>

              <Typography variant="body1" paragraph>
                {product.description}
              </Typography>

              <Divider sx={{ my: 3 }} />

              <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                <Button
                  variant="contained"
                  size="large"
                  startIcon={<ShoppingCart />}
                  disabled={product.stock === 0}
                >
                  {product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
                </Button>
                {product.isLocal && (
                  <Button
                    variant="outlined"
                    size="large"
                    startIcon={<Edit />}
                    component={Link}
                    to={`/products?edit=${product.id}`}
                  >
                    Edit Product
                  </Button>
                )}
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {product.images && product.images.length > 1 && (
        <Box sx={{ mt: 4 }}>
          <Typography variant="h5" gutterBottom>
            Product Gallery
          </Typography>
          <Grid container spacing={2}>
            {product.images.map((image, index) => (
              <Grid item key={index} size={{ xs: 6, sm: 4, md: 3 }}>
                <Avatar
                  src={image}
                  variant="rounded"
                  sx={{ width: '100%', height: 120 }}
                />
              </Grid>
            ))}
          </Grid>
        </Box>
      )}
    </Box>
  );
}

export default ProductDetails;