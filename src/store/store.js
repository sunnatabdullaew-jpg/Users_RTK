import { configureStore } from "@reduxjs/toolkit";
import userReducer from "../reducer/AppReduce.jsx";

export const store = configureStore({
    reducer: {
        user: userReducer,
    },
})
