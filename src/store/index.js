import { configureStore } from '@reduxjs/toolkit';
import productsReducer from './productSlice'; // Attention au nom du fichier exact

const store = configureStore({
  reducer: {
    products: productsReducer,
  },
});

export default store;
