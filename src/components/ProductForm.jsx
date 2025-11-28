import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  Card,
  CardContent,
  TextField,
  Button,
  Grid,
  Typography,
  MenuItem,
  Box,
  Avatar,
  Alert,
  IconButton,
  InputAdornment
} from '@mui/material';
import { Delete, Link, Image } from '@mui/icons-material';
import { clearUploadError } from '../store/productSlice';

const ProductForm = ({ product, categories = [], onSubmit, onCancel }) => {
  const dispatch = useDispatch();
  const { uploadError } = useSelector((state) => state.products);
  
  const [formData, setFormData] = useState({
    title: '',
    price: '',
    category: '',
    brand: '',
    stock: '',
    description: '',
    discountPercentage: '',
    thumbnail: '',
    images: []
  });
  const [errors, setErrors] = useState({});
  const [imageUrl, setImageUrl] = useState('');
  const [imagePreview, setImagePreview] = useState('');
  const defaultCategories = [
    'smartphones', 'laptops', 'fragrances', 'skincare', 'groceries',
    'home-decoration', 'furniture', 'tops', 'womens-dresses', 'womens-shoes',
    'mens-shirts', 'mens-shoes', 'mens-watches', 'womens-watches', 'womens-bags',
    'womens-jewellery', 'sunglasses', 'automotive', 'motorcycle', 'lighting'
  ];
  const getAvailableCategories = () => {
    if (categories.length === 0) return defaultCategories;
    
    return categories.map(cat => {
      if (typeof cat === 'string') return cat;
      if (typeof cat === 'object' && cat.name) return cat.name;
      if (typeof cat === 'object' && cat.slug) return cat.slug;
      return String(cat);
    }).filter(Boolean);
  };

  const availableCategories = getAvailableCategories();

  useEffect(() => {
    if (product) {
      setFormData({
        title: product.title || '',
        price: product.price || '',
        category: product.category || '',
        brand: product.brand || '',
        stock: product.stock || '',
        description: product.description || '',
        discountPercentage: product.discountPercentage || '',
        thumbnail: product.thumbnail || '',
        images: product.images || []
      });
      if (product.thumbnail) {
        setImagePreview(product.thumbnail);
        setImageUrl(product.thumbnail);
      }
    }
  }, [product]);

  useEffect(() => {
    return () => {
      dispatch(clearUploadError());
    };
  }, [dispatch]);

  const handleImageUrlChange = (e) => {
    const url = e.target.value;
    setImageUrl(url);
    if (url) {
      try {
        new URL(url); 
        setImagePreview(url);
        setFormData(prev => ({
          ...prev,
          thumbnail: url,
          images: [url]
        }));
      } catch (error) {
        setImagePreview('');
      }
    } else {
      setImagePreview('');
      setFormData(prev => ({
        ...prev,
        thumbnail: '',
        images: []
      }));
    }
  };

  const handleRemoveImage = () => {
    setImagePreview('');
    setImageUrl('');
    setFormData(prev => ({
      ...prev,
      thumbnail: '',
      images: []
    }));
    dispatch(clearUploadError());
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Product title is required';
    }

    if (!formData.price || isNaN(formData.price) || Number(formData.price) <= 0) {
      newErrors.price = 'Valid price is required';
    }

    if (!formData.category) {
      newErrors.category = 'Category is required';
    }

    if (!formData.stock || isNaN(formData.stock) || Number(formData.stock) < 0) {
      newErrors.stock = 'Valid stock quantity is required';
    }

    if (formData.discountPercentage && (isNaN(formData.discountPercentage) || Number(formData.discountPercentage) < 0)) {
      newErrors.discountPercentage = 'Discount must be a non-negative number';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit({
        ...formData,
        price: parseFloat(formData.price),
        stock: parseInt(formData.stock),
        discountPercentage: formData.discountPercentage ? parseFloat(formData.discountPercentage) : 0,
        ...(product && { id: product.id, isLocal: product.isLocal })
      });
    }
  };

  const handleCloseError = () => {
    dispatch(clearUploadError());
  };
  const sampleImages = [
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=400&h=300&fit=crop'
  ];

  const handleSampleImageClick = (url) => {
    setImageUrl(url);
    setImagePreview(url);
    setFormData(prev => ({
      ...prev,
      thumbnail: url,
      images: [url]
    }));
  };

  const formatCategoryName = (category) => {
    return category.charAt(0).toUpperCase() + category.slice(1).replace(/-/g, ' ');
  };

  return (
    <Card>
      <CardContent>
        <Typography variant="h5" gutterBottom>
          {product ? 'Edit Product' : 'Add New Product'}
        </Typography>
        
        {uploadError && (
          <Alert 
            severity="error" 
            sx={{ mb: 2 }}
            action={
              <IconButton
                aria-label="close"
                color="inherit"
                size="small"
                onClick={handleCloseError}
              >
                <Delete fontSize="inherit" />
              </IconButton>
            }
          >
            {uploadError}
          </Alert>
        )}
        
        <form onSubmit={handleSubmit}>
          <Grid container spacing={3}>
            <Grid item size={12}>
              <Typography variant="h6" gutterBottom>
                Product Image
              </Typography>
              
              <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2, mb: 2 }}>
                {imagePreview ? (
                  <Box sx={{ position: 'relative', display: 'inline-block' }}>
                    <Avatar
                      src={imagePreview}
                      sx={{ width: 100, height: 100 }}
                      variant="rounded"
                    />
                    <IconButton
                      onClick={handleRemoveImage}
                      sx={{
                        position: 'absolute',
                        top: -8,
                        right: -8,
                        backgroundColor: 'error.main',
                        color: 'white',
                        '&:hover': {
                          backgroundColor: 'error.dark',
                        },
                      }}
                      size="small"
                    >
                      <Delete />
                    </IconButton>
                  </Box>
                ) : (
                  <Avatar
                    sx={{ width: 100, height: 100, bgcolor: 'grey.300' }}
                    variant="rounded"
                  >
                    <Image />
                  </Avatar>
                )}
                
                <Box sx={{ flex: 1 }}>
                  <TextField
                    fullWidth
                    label="Image URL"
                    value={imageUrl}
                    onChange={handleImageUrlChange}
                    placeholder="Paste image URL here..."
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <Link />
                        </InputAdornment>
                      ),
                    }}
                    helperText="Paste a direct image URL (jpg, png, webp)"
                  />
                  
                  <Typography variant="caption" display="block" sx={{ mt: 1, mb: 1 }}>
                    Or use sample images:
                  </Typography>
                  
                  <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                    {sampleImages.map((url, index) => (
                      <Avatar
                        key={index}
                        src={url}
                        sx={{ 
                          width: 40, 
                          height: 40, 
                          cursor: 'pointer',
                          border: imagePreview === url ? '2px solid #1976d2' : '1px solid #ddd'
                        }}
                        onClick={() => handleSampleImageClick(url)}
                        variant="rounded"
                      />
                    ))}
                  </Box>
                </Box>
              </Box>
            </Grid>

            <Grid item size={12}>
              <TextField
                fullWidth
                label="Product Title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                error={!!errors.title}
                helperText={errors.title}
                required
              />
            </Grid>

            <Grid item size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                label="Price"
                name="price"
                type="number"
                value={formData.price}
                onChange={handleChange}
                error={!!errors.price}
                helperText={errors.price}
                inputProps={{ step: "0.01", min: "0" }}
                required
              />
            </Grid>

            <Grid item size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                label="Discount Percentage"
                name="discountPercentage"
                type="number"
                value={formData.discountPercentage}
                onChange={handleChange}
                error={!!errors.discountPercentage}
                helperText={errors.discountPercentage}
                inputProps={{ step: "0.01", min: "0", max: "100" }}
              />
            </Grid>

            <Grid item size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                select
                label="Category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                error={!!errors.category}
                helperText={errors.category}
                required
              >
                {availableCategories.map((category) => (
                  <MenuItem key={category} value={category}>
                    {formatCategoryName(category)}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>

            <Grid item size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                label="Brand"
                name="brand"
                value={formData.brand}
                onChange={handleChange}
              />
            </Grid>

            <Grid item size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                label="Stock Quantity"
                name="stock"
                type="number"
                value={formData.stock}
                onChange={handleChange}
                error={!!errors.stock}
                helperText={errors.stock}
                inputProps={{ min: "0" }}
                required
              />
            </Grid>

            <Grid item size={12}>
              <TextField
                fullWidth
                multiline
                rows={4}
                label="Description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Enter product description..."
              />
            </Grid>

            <Grid item size={12}>
              <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                <Button
                  type="submit"
                  variant="contained"
                  color="primary"
                  size="large"
                >
                  {product ? 'Update Product' : 'Add Product'}
                </Button>
                <Button
                  variant="outlined"
                  color="secondary"
                  size="large"
                  onClick={onCancel}
                >
                  Cancel
                </Button>
              </Box>
            </Grid>
          </Grid>
        </form>
      </CardContent>
    </Card>
  );
};

export default ProductForm;