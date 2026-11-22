import { configureStore } from "@reduxjs/toolkit";
import favoritesReducer from "./slices/favoriteSlice";
import filterReducer from "./slices/filterslice";

export const store = configureStore({
  reducer: {
    favorites: favoritesReducer,
    filters: filterReducer,
  },
});
