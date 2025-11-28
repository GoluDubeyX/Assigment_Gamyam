import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
const API_BASE_URL = 'https://dummyjson.com';
const loadFromLocalStorage = () => {
  try {
    const serializedState = localStorage.getItem('localProducts');
    if (serializedState === null) {
      return [];
    }
    return JSON.parse(serializedState);
  } catch (err) {
    console.error('Error loading from localStorage:', err);
    return [];
  }
};

const saveToLocalStorage = (state) => {
  try {
    const serializedState = JSON.stringify(state);
    localStorage.setItem('localProducts', serializedState);
  } catch (err) {
    console.error('Error saving to localStorage:', err);
  }
};


export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async ({ limit = 30, skip = 0 } = {}) => {
    const response = await fetch(`${API_BASE_URL}/products?limit=${limit}&skip=${skip}`);
    if (!response.ok) {
      throw new Error('Failed to fetch products');
    }
    const data = await response.json();
    return data;
  }
);


export const searchProducts = createAsyncThunk(
  'products/searchProducts',
  async (searchTerm) => {
    const response = await fetch(`${API_BASE_URL}/products/search?q=${encodeURIComponent(searchTerm)}`);
    if (!response.ok) {
      throw new Error('Failed to search products');
    }
    const data = await response.json();
    return data;
  }
);


export const fetchCategories = createAsyncThunk(
  'products/fetchCategories',
  async () => {
    const response = await fetch(`${API_BASE_URL}/products/categories`);
    if (!response.ok) {
      throw new Error('Failed to fetch categories');
    }
    const data = await response.json();
    return data;
  }
);


export const uploadToCloudinary = createAsyncThunk(
  'products/uploadToCloudinary',
  async (file, { rejectWithValue }) => {
    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('upload_preset', 'product_images');
      
      const response = await fetch(
        `https://api.cloudinary.com/v1_1/dgcb18ek7/image/upload`,
        {
          method: 'POST',
          body: formData,
        }
      );
      
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error?.message || 'Upload failed');
      }
      
      return data.secure_url;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const productSlice = createSlice({
  name: 'products',
  initialState: {
    items: [],
    filteredItems: [],
    localProducts: loadFromLocalStorage(),
    categories: [],
    loading: false,
    error: null,
    view: 'list',
    searchTerm: '',
    currentPage: 1,
    itemsPerPage: 8,
    totalProducts: 0,
    uploadLoading: false,
    uploadError: null
  },
  reducers: {
    setView: (state, action) => {
      state.view = action.payload;
    },
    setSearchTerm: (state, action) => {
      state.searchTerm = action.payload;
    },
    setCurrentPage: (state, action) => {
      state.currentPage = action.payload;
    },
    addLocalProduct: (state, action) => {
      const newProduct = {
        ...action.payload,
        id: Date.now(), 
        isLocal: true,
        createdAt: new Date().toISOString() 
      };
   
      state.localProducts.unshift(newProduct);
      saveToLocalStorage(state.localProducts);
    },
    updateLocalProduct: (state, action) => {
      const { id, ...updates } = action.payload;
      const index = state.localProducts.findIndex(product => product.id === id);
      if (index !== -1) {
        state.localProducts[index] = { ...state.localProducts[index], ...updates };
        saveToLocalStorage(state.localProducts);
      }
    },
    deleteLocalProduct: (state, action) => {
      state.localProducts = state.localProducts.filter(product => product.id !== action.payload);
      saveToLocalStorage(state.localProducts);
    },
    clearSearch: (state) => {
      state.searchTerm = '';
      state.filteredItems = [];
    },
    reorderLocalProducts: (state, action) => {
      state.localProducts = action.payload;
      saveToLocalStorage(state.localProducts);
    },
    clearUploadError: (state) => {
      state.uploadError = null;
    },

    searchLocalProducts: (state, action) => {
      const searchTerm = action.payload.toLowerCase();
      if (!searchTerm.trim()) {
        state.filteredItems = [];
        return;
      }
      
      const localSearchResults = state.localProducts.filter(product =>
        product.title?.toLowerCase().includes(searchTerm) ||
        product.description?.toLowerCase().includes(searchTerm) ||
        product.category?.toLowerCase().includes(searchTerm) ||
        product.brand?.toLowerCase().includes(searchTerm)
      );
      
      state.filteredItems = localSearchResults;
    },
  },
  extraReducers: (builder) => {
    builder
      
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.products;
        state.totalProducts = action.payload.total;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
    
      .addCase(searchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(searchProducts.fulfilled, (state, action) => {
        state.loading = false;
        const apiResults = action.payload.products || [];
        
       
        const localSearchResults = state.localProducts.filter(product =>
          product.title?.toLowerCase().includes(state.searchTerm.toLowerCase()) ||
          product.description?.toLowerCase().includes(state.searchTerm.toLowerCase()) ||
          product.category?.toLowerCase().includes(state.searchTerm.toLowerCase()) ||
          product.brand?.toLowerCase().includes(state.searchTerm.toLowerCase())
        );
        
      
        const combinedResults = [...localSearchResults, ...apiResults];
        const uniqueResults = combinedResults.filter((product, index, self) =>
          index === self.findIndex(p => 
            p.id === product.id && 
            p.isLocal === product.isLocal
          )
        );
        
        state.filteredItems = uniqueResults;
      })
      .addCase(searchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
        
      
        const localSearchResults = state.localProducts.filter(product =>
          product.title?.toLowerCase().includes(state.searchTerm.toLowerCase()) ||
          product.description?.toLowerCase().includes(state.searchTerm.toLowerCase()) ||
          product.category?.toLowerCase().includes(state.searchTerm.toLowerCase()) ||
          product.brand?.toLowerCase().includes(state.searchTerm.toLowerCase())
        );
        
        state.filteredItems = localSearchResults;
      })
     
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.categories = action.payload;
      })
   
      .addCase(uploadToCloudinary.pending, (state) => {
        state.uploadLoading = true;
        state.uploadError = null;
      })
      .addCase(uploadToCloudinary.fulfilled, (state, action) => {
        state.uploadLoading = false;
        state.uploadError = null;
      })
      .addCase(uploadToCloudinary.rejected, (state, action) => {
        state.uploadLoading = false;
        state.uploadError = action.error.message;
      });
  },
});

export const {
  setView,
  setSearchTerm,
  setCurrentPage,
  addLocalProduct,
  updateLocalProduct,
  deleteLocalProduct,
  clearSearch,
  reorderLocalProducts,
  clearUploadError,
  searchLocalProducts 
} = productSlice.actions;

export default productSlice.reducer;