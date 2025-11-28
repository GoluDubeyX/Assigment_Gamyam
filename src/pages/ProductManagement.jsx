import React, { useState, useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  Typography,
  Button,
  Grid,
  Box,
  Snackbar,
  Alert,
  CircularProgress
} from '@mui/material';
import ProductList from '../components/ProductList';
import ProductForm from '../components/ProductForm';
import SearchBar from '../components/SearchBar';
import { 
  fetchProducts, 
  fetchCategories,
  searchProducts,
  setView, 
  setSearchTerm, 
  setCurrentPage,
  addLocalProduct,
  updateLocalProduct
} from '../store/productSlice';

function ProductManagement() {
  const dispatch = useDispatch();
  const {
    items,
    filteredItems,
    localProducts,
    categories,
    loading,
    error,
    view,
    searchTerm,
    currentPage,
    itemsPerPage
  } = useSelector((state) => state.products);

  const [editingProduct, setEditingProduct] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  const allProducts = [...localProducts, ...items];

  const displayedProducts = useMemo(() => {
    if (!searchTerm.trim()) {
      return allProducts;
    }

    const searchedLocalProducts = localProducts.filter(product =>
      product.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.category?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.brand?.toLowerCase().includes(searchTerm.toLowerCase())
    );
    

    const apiSearchResults = filteredItems || [];
    

    const combinedResults = [...searchedLocalProducts, ...apiSearchResults];
    const uniqueResults = combinedResults.filter((product, index, self) =>
      index === self.findIndex(p => 
        p.id === product.id && 
        p.isLocal === product.isLocal
      )
    );
    
    return uniqueResults;
  }, [searchTerm, filteredItems, localProducts, allProducts]);

  // Pagination
  const totalPages = Math.ceil(displayedProducts.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentProducts = displayedProducts.slice(startIndex, startIndex + itemsPerPage);

  useEffect(() => {
    dispatch(fetchProducts({ limit: 30, skip: 0 }));
    dispatch(fetchCategories());
  }, [dispatch]);


  useEffect(() => {
    if (searchTerm.trim()) {
      const timer = setTimeout(() => {
        dispatch(searchProducts(searchTerm));
      }, 500);

      return () => clearTimeout(timer);
    }
  }, [searchTerm, dispatch]);

  const handleAddProduct = (productData) => {
    dispatch(addLocalProduct(productData));
    setShowForm(false);
    showSnackbar('Product added successfully!', 'success');
  };

  const handleEditProduct = (productData) => {
    if (productData.isLocal) {
      dispatch(updateLocalProduct(productData));
    }
    setEditingProduct(null);
    setShowForm(false);
    showSnackbar('Product updated successfully!', 'success');
  };

  const handleEditClick = (product) => {
    setEditingProduct(product);
    setShowForm(true);
  };

  const handleCancelEdit = () => {
    setEditingProduct(null);
    setShowForm(false);
  };

  const handleSearch = (term) => {
    dispatch(setSearchTerm(term));
    dispatch(setCurrentPage(1));
  };

  const handleViewChange = (newView) => {
    dispatch(setView(newView));
  };

  const handlePageChange = (newPage) => {
    dispatch(setCurrentPage(newPage));
  };

  const showSnackbar = (message, severity) => {
    setSnackbar({ open: true, message, severity });
  };

  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  if (loading && items.length === 0) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Grid container spacing={2} alignItems="center" justifyContent="space-between">
          <Grid item>
            <Typography variant="h4" gutterBottom>
              Product Management
            </Typography>
            <Typography variant="body1" color="textSecondary">
              Showing {currentProducts.length} of {displayedProducts.length} products
              {searchTerm && ` for "${searchTerm}"`}
            </Typography>
            {searchTerm && (
              <Typography variant="caption" color="textSecondary" display="block">
                {localProducts.filter(p => 
                  p.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                  p.description?.toLowerCase().includes(searchTerm.toLowerCase())
                ).length} local products found
              </Typography>
            )}
          </Grid>
          <Grid item>
            <Button
              variant="contained"
              color="primary"
              onClick={() => setShowForm(true)}
              disabled={showForm}
            >
              Add Product
            </Button>
          </Grid>
        </Grid>

        <SearchBar searchTerm={searchTerm} onSearchChange={handleSearch} />

        <Box sx={{ mt: 2, display: 'flex', gap: 1, alignItems: 'center' }}>
          <Button
            variant={view === 'list' ? 'contained' : 'outlined'}
            onClick={() => handleViewChange('list')}
          >
            List View
          </Button>
          <Button
            variant={view === 'card' ? 'contained' : 'outlined'}
            onClick={() => handleViewChange('card')}
          >
            Card View
          </Button>
          {searchTerm && (
            <Button
              variant="outlined"
              color="secondary"
              onClick={() => handleSearch('')}
              sx={{ ml: 2 }}
            >
              Clear Search
            </Button>
          )}
        </Box>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          Error: {error}
        </Alert>
      )}

      {showForm ? (
        <ProductForm
          product={editingProduct}
          categories={categories}
          onSubmit={editingProduct ? handleEditProduct : handleAddProduct}
          onCancel={handleCancelEdit}
        />
      ) : (
        <ProductList
          products={currentProducts}
          view={view}
          onEdit={handleEditClick}
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
          loading={loading && displayedProducts.length === 0}
        />
      )}

      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert onClose={handleCloseSnackbar} severity={snackbar.severity}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}

export default ProductManagement;