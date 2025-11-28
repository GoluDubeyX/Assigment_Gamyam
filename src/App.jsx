
import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider, CssBaseline, Box } from '@mui/material';
import { theme } from './styles/theme';
import Layout from './components/Layout';
import ErrorBoundary from './components/ErrorBoundary';
import SuspenseFallback from './components/SuspenseFallback';
import LoadingSpinner from './components/LoadingSpinner';


const ProductManagement = lazy(() => import('./pages/ProductManagement'));
const ProductDetails = lazy(() => import('./pages/ProductDetails'));
const Categories = lazy(() => import('./pages/Categories'));
const About = lazy(() => import('./pages/About'));


const withErrorBoundary = (Component, errorBoundaryProps = {}) => (props) => (
  <ErrorBoundary {...errorBoundaryProps}>
    <Component {...props} />
  </ErrorBoundary>
);


const LazyProductManagement = withErrorBoundary(ProductManagement, {
  showDetails: process.env.NODE_ENV === 'development'
});

const LazyProductDetails = withErrorBoundary(ProductDetails, {
  showDetails: process.env.NODE_ENV === 'development'
});

const LazyCategories = withErrorBoundary(Categories, {
  showDetails: process.env.NODE_ENV === 'development'
});

const LazyAbout = withErrorBoundary(About, {
  showDetails: process.env.NODE_ENV === 'development'
});

function App() {
  return (
    <ErrorBoundary 
      showDetails={process.env.NODE_ENV === 'development'}
      fallback={
        <Box 
          display="flex" 
          justifyContent="center" 
          alignItems="center" 
          minHeight="100vh"
        >
          <LoadingSpinner 
            message="Initializing application..." 
            fullScreen 
          />
        </Box>
      }
    >
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Router>
          <Layout>
            <Suspense fallback={<SuspenseFallback type="page" />}>
              <Routes>
                <Route 
                  path="/" 
                  element={<Navigate to="/products" replace />} 
                />
                <Route 
                  path="/products" 
                  element={<LazyProductManagement />} 
                />
                <Route 
                  path="/products/:id" 
                  element={<LazyProductDetails />} 
                />
                <Route 
                  path="/categories" 
                  element={<LazyCategories />} 
                />
                <Route 
                  path="/about" 
                  element={<LazyAbout />} 
                />
                <Route 
                  path="*" 
                  element={
                    <ErrorBoundary>
                      <Navigate to="/products" replace />
                    </ErrorBoundary>
                  } 
                />
              </Routes>
            </Suspense>
          </Layout>
        </Router>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;