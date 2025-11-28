import React, { useState, useEffect } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Card,
  CardContent,
  Typography,
  Grid,
  IconButton,
  Box,
  Pagination,
  Chip,
  CircularProgress,
  Avatar,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Button,
  Snackbar,
  Alert,
  useMediaQuery,
  useTheme
} from '@mui/material';
import { Edit, Delete, Visibility } from '@mui/icons-material';
import { useDispatch } from 'react-redux';
import { deleteLocalProduct } from '../store/productSlice';

const ProductList = ({
  products,
  view,
  onEdit,
  currentPage,
  totalPages,
  onPageChange,
  loading
}) => {
  const dispatch = useDispatch();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const isTablet = useMediaQuery(theme.breakpoints.down('lg'));
  
  const [deleteDialog, setDeleteDialog] = useState({
    open: false,
    productId: null,
    productName: ''
  });
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'success'
  });
  const effectiveView = isMobile ? 'card' : view;

  const handlePageChange = (event, value) => {
    onPageChange(value);
  };

  const handleDeleteClick = (productId, productName) => {
    setDeleteDialog({
      open: true,
      productId,
      productName
    });
  };

  const handleDeleteConfirm = () => {
    if (deleteDialog.productId) {
      dispatch(deleteLocalProduct(deleteDialog.productId));
      setDeleteDialog({ open: false, productId: null, productName: '' });
      showSnackbar('Product deleted successfully!', 'success');
    }
  };

  const handleDeleteCancel = () => {
    setDeleteDialog({ open: false, productId: null, productName: '' });
  };

  const showSnackbar = (message, severity) => {
    setSnackbar({ open: true, message, severity });
  };

  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="200px">
        <CircularProgress />
      </Box>
    );
  }

  if (products.length === 0) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="200px">
        <Typography variant="h6" color="textSecondary">
          No products found
        </Typography>
      </Box>
    );
  }
  if (effectiveView === 'list' && !isMobile) {
    return (
      <Box>
        <TableContainer 
          component={Paper} 
          sx={{ 
            overflowX: 'auto',
            '& .MuiTable-root': {
              minWidth: isTablet ? 800 : '100%'
            }
          }}
        >
          <Table sx={{ minWidth: isTablet ? 800 : 650 }}>
            <TableHead>
              <TableRow>
                <TableCell sx={{ fontWeight: 600, fontSize: { xs: '0.75rem', sm: '0.875rem' } }}>#</TableCell>
                <TableCell sx={{ fontWeight: 600, fontSize: { xs: '0.75rem', sm: '0.875rem' } }}>Product</TableCell>
                <TableCell sx={{ fontWeight: 600, fontSize: { xs: '0.75rem', sm: '0.875rem' } }}>Price</TableCell>
                <TableCell sx={{ fontWeight: 600, fontSize: { xs: '0.75rem', sm: '0.875rem' }, display: { xs: 'none', md: 'table-cell' } }}>Category</TableCell>
                <TableCell sx={{ fontWeight: 600, fontSize: { xs: '0.75rem', sm: '0.875rem' }, display: { xs: 'none', lg: 'table-cell' } }}>Brand</TableCell>
                <TableCell sx={{ fontWeight: 600, fontSize: { xs: '0.75rem', sm: '0.875rem' } }}>Stock</TableCell>
                <TableCell sx={{ fontWeight: 600, fontSize: { xs: '0.75rem', sm: '0.875rem' }, display: { xs: 'none', sm: 'table-cell' } }}>Rating</TableCell>
                <TableCell sx={{ fontWeight: 600, fontSize: { xs: '0.75rem', sm: '0.875rem' }, display: { xs: 'none', sm: 'table-cell' } }}>Type</TableCell>
                <TableCell sx={{ fontWeight: 600, fontSize: { xs: '0.75rem', sm: '0.875rem' } }}>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {products.map((product, index) => (
                <TableRow key={`${product.id}-${product.isLocal ? 'local' : 'api'}-${index}`} hover>
                  <TableCell>
                    <Typography variant="body2" fontWeight="bold" fontSize={{ xs: '0.75rem', sm: '0.875rem' }}>
                      {index + 1}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', minWidth: 200 }}>
                      {product.thumbnail && (
                        <Avatar
                          src={product.thumbnail}
                          sx={{ 
                            width: { xs: 40, sm: 50 }, 
                            height: { xs: 40, sm: 50 }, 
                            mr: { xs: 1, sm: 2 } 
                          }}
                          variant="rounded"
                        />
                      )}
                      <Box sx={{ minWidth: 0 }}>
                        <Typography 
                          variant="subtitle1" 
                          fontWeight="bold" 
                          fontSize={{ xs: '0.875rem', sm: '1rem' }}
                          noWrap
                        >
                          {product.title}
                        </Typography>
                        <Typography 
                          variant="body2" 
                          color="textSecondary" 
                          fontSize={{ xs: '0.7rem', sm: '0.875rem' }}
                          sx={{ 
                            display: { xs: 'none', sm: 'block' },
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                            maxWidth: 200
                          }}
                        >
                          {product.description}
                        </Typography>
                      </Box>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body1" fontWeight="bold" fontSize={{ xs: '0.875rem', sm: '1rem' }}>
                      ${product.price}
                    </Typography>
                    {product.discountPercentage && (
                      <Typography variant="body2" color="error" fontSize={{ xs: '0.7rem', sm: '0.875rem' }}>
                        {product.discountPercentage}% off
                      </Typography>
                    )}
                  </TableCell>
                  <TableCell sx={{ display: { xs: 'none', md: 'table-cell' } }}>
                    <Chip 
                      label={product.category} 
                      size="small"
                      sx={{ fontSize: { xs: '0.7rem', sm: '0.875rem' } }}
                      color={product.isLocal ? "secondary" : "default"}
                    />
                  </TableCell>
                  <TableCell sx={{ display: { xs: 'none', lg: 'table-cell' } }}>
                    <Typography variant="body2" fontSize={{ xs: '0.7rem', sm: '0.875rem' }}>
                      {product.brand || 'N/A'}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={product.stock}
                      size="small"
                      sx={{ fontSize: { xs: '0.7rem', sm: '0.875rem' } }}
                      color={product.stock > 50 ? 'success' : product.stock > 10 ? 'warning' : 'error'}
                    />
                  </TableCell>
                  <TableCell sx={{ display: { xs: 'none', sm: 'table-cell' } }}>
                    <Chip
                      label={product.rating?.toFixed(1) || 'N/A'}
                      size="small"
                      sx={{ fontSize: { xs: '0.7rem', sm: '0.875rem' } }}
                      color="primary"
                    />
                  </TableCell>
                  <TableCell sx={{ display: { xs: 'none', sm: 'table-cell' } }}>
                    <Chip
                      label={product.isLocal ? "Local" : "API"}
                      size="small"
                      sx={{ fontSize: { xs: '0.7rem', sm: '0.875rem' } }}
                      color={product.isLocal ? "secondary" : "primary"}
                    />
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', gap: { xs: 0.5, sm: 1 } }}>
                      <IconButton 
                        onClick={() => onEdit(product)} 
                        color="primary"
                        size="small"
                        disabled={!product.isLocal}
                        title={product.isLocal ? "Edit Product" : "API products cannot be edited"}
                      >
                        <Edit fontSize={isMobile ? "small" : "medium"} />
                      </IconButton>
                      <IconButton 
                        onClick={() => handleDeleteClick(product.id, product.title)} 
                        color="error"
                        size="small"
                        disabled={!product.isLocal}
                        title={product.isLocal ? "Delete Product" : "API products cannot be deleted"}
                      >
                        <Delete fontSize={isMobile ? "small" : "medium"} />
                      </IconButton>
                    </Box>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        {totalPages > 1 && (
          <Box sx={{ mt: 2, display: 'flex', justifyContent: 'center' }}>
            <Pagination
              count={totalPages}
              page={currentPage}
              onChange={handlePageChange}
              color="primary"
              size={isMobile ? "small" : "medium"}
            />
          </Box>
        )}
        <Dialog
          open={deleteDialog.open}
          onClose={handleDeleteCancel}
          aria-labelledby="delete-dialog-title"
          aria-describedby="delete-dialog-description"
          fullScreen={isMobile}
        >
          <DialogTitle id="delete-dialog-title">
            Delete Product
          </DialogTitle>
          <DialogContent>
            <DialogContentText id="delete-dialog-description">
              Are you sure you want to delete "<strong>{deleteDialog.productName}</strong>"? 
              This action cannot be undone.
            </DialogContentText>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleDeleteCancel} color="primary">
              Cancel
            </Button>
            <Button onClick={handleDeleteConfirm} color="error" variant="contained" autoFocus>
              Delete
            </Button>
          </DialogActions>
        </Dialog>
        <Snackbar
          open={snackbar.open}
          autoHideDuration={3000}
          onClose={handleCloseSnackbar}
          anchorOrigin={{ 
            vertical: isMobile ? 'top' : 'bottom', 
            horizontal: 'center' 
          }}
        >
          <Alert onClose={handleCloseSnackbar} severity={snackbar.severity}>
            {snackbar.message}
          </Alert>
        </Snackbar>
      </Box>
    );
  }
  return (
    <Box>
      <Grid container spacing={2}>
        {products.map((product, index) => (
          <Grid 
            item 
            key={`${product.id}-${product.isLocal ? 'local' : 'api'}-${index}`} 
            size={{ 
              xs: 12, 
              sm: 6, 
              md: effectiveView === 'card' ? 4 : 6,
              lg: effectiveView === 'card' ? 3 : 4
            }}
          >
            <Card 
              sx={{ 
                height: '100%', 
                display: 'flex', 
                flexDirection: 'column',
                transition: 'all 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-4px)',
                  boxShadow: 3
                }
              }}
            >
              {product.thumbnail && (
                <Box
                  component="img"
                  src={product.thumbnail}
                  alt={product.title}
                  sx={{
                    width: '100%',
                    height: { xs: 160, sm: 180, md: 200 },
                    objectFit: 'cover'
                  }}
                />
              )}
              <CardContent sx={{ flexGrow: 1, p: { xs: 1.5, sm: 2 } }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
                  <Chip
                    label={`#${index + 1}`}
                    size="small"
                    sx={{ fontSize: { xs: '0.7rem', sm: '0.875rem' } }}
                    color={product.isLocal ? "secondary" : "primary"}
                  />
                  <Chip
                    label={product.isLocal ? "Local" : "API"}
                    size="small"
                    sx={{ fontSize: { xs: '0.7rem', sm: '0.875rem' } }}
                    color={product.isLocal ? "secondary" : "primary"}
                  />
                </Box>
                
                <Typography 
                  variant="h6" 
                  gutterBottom 
                  noWrap
                  fontSize={{ xs: '1rem', sm: '1.125rem' }}
                >
                  {product.title}
                </Typography>
                
                <Box sx={{ mb: 1 }}>
                  <Typography 
                    variant="h5" 
                    color="primary" 
                    component="span"
                    fontSize={{ xs: '1.25rem', sm: '1.5rem' }}
                  >
                    ${product.price}
                  </Typography>
                  {product.discountPercentage && (
                    <Typography 
                      variant="body2" 
                      color="error" 
                      component="span" 
                      sx={{ ml: 1 }}
                      fontSize={{ xs: '0.75rem', sm: '0.875rem' }}
                    >
                      {product.discountPercentage}% off
                    </Typography>
                  )}
                </Box>

                <Chip 
                  label={product.category} 
                  size="small" 
                  sx={{ mb: 1, fontSize: { xs: '0.7rem', sm: '0.875rem' } }} 
                />
                
                <Box sx={{ mb: 1, display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                  <Chip
                    label={`Stock: ${product.stock}`}
                    size="small"
                    sx={{ fontSize: { xs: '0.7rem', sm: '0.875rem' } }}
                    color={product.stock > 50 ? 'success' : product.stock > 10 ? 'warning' : 'error'}
                  />
                  <Chip
                    label={`Rating: ${product.rating?.toFixed(1) || 'N/A'}`}
                    size="small"
                    sx={{ fontSize: { xs: '0.7rem', sm: '0.875rem' } }}
                    color="primary"
                  />
                </Box>

                <Typography 
                  variant="body2" 
                  color="textSecondary" 
                  sx={{ mb: 2 }}
                  fontSize={{ xs: '0.75rem', sm: '0.875rem' }}
                >
                  {product.description?.substring(0, { xs: 80, sm: 100 })}...
                </Typography>

                <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 'auto' }}>
                  <IconButton 
                    onClick={() => onEdit(product)} 
                    color="primary" 
                    size="small"
                    disabled={!product.isLocal}
                    title={product.isLocal ? "Edit Product" : "API products cannot be edited"}
                  >
                    <Edit fontSize={isMobile ? "small" : "medium"} />
                  </IconButton>
                  <IconButton 
                    onClick={() => handleDeleteClick(product.id, product.title)} 
                    color="error" 
                    size="small"
                    disabled={!product.isLocal}
                    title={product.isLocal ? "Delete Product" : "API products cannot be deleted"}
                  >
                    <Delete fontSize={isMobile ? "small" : "medium"} />
                  </IconButton>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {totalPages > 1 && (
        <Box sx={{ mt: 3, display: 'flex', justifyContent: 'center' }}>
          <Pagination
            count={totalPages}
            page={currentPage}
            onChange={handlePageChange}
            color="primary"
            size={isMobile ? "small" : "medium"}
          />
        </Box>
      )}
      <Dialog
        open={deleteDialog.open}
        onClose={handleDeleteCancel}
        aria-labelledby="delete-dialog-title"
        aria-describedby="delete-dialog-description"
        fullScreen={isMobile}
      >
        <DialogTitle id="delete-dialog-title">
          Delete Product
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="delete-dialog-description">
            Are you sure you want to delete "<strong>{deleteDialog.productName}</strong>"? 
            This action cannot be undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleDeleteCancel} color="primary">
            Cancel
          </Button>
          <Button onClick={handleDeleteConfirm} color="error" variant="contained" autoFocus>
            Delete
          </Button>
        </DialogActions>
      </Dialog>
      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ 
          vertical: isMobile ? 'top' : 'bottom', 
          horizontal: 'center' 
        }}
      >
        <Alert onClose={handleCloseSnackbar} severity={snackbar.severity}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default ProductList;