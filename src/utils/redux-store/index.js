import { configureStore } from "@reduxjs/toolkit";
import { suggestionApi } from "./api/suggestions";

export const store = configureStore({
    reducer: {
        [suggestionApi.reducerPath]: suggestionApi.reducer,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(suggestionApi.middleware),
})