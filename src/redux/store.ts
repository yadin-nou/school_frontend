import { combineReducers, configureStore } from "@reduxjs/toolkit";
import userReducer from "../features/user/userSlice";
import cartReducer from "../features/cart/cartSlice";
import storage from "redux-persist/es/storage";
import { persistReducer, persistStore } from "redux-persist";

const cartPersistConfig = {
  key: "cart",
  storage,
};

const rootReducer = combineReducers({
  userInfo: userReducer,
  cartInfo: persistReducer(cartPersistConfig, cartReducer),
});

const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({ serializableCheck: false }),
});

export const persistor = persistStore(store);
//Automatically infers the shape of your entire Redux store
/*Those two lines extract TypeScript types directly from your actual store object, so your types always stay in sync with your slices automatically.

1. export type RootState = ReturnType<typeof store.getState>;

This creates a blueprint of your entire Redux state without you having to type it out by hand.
• store.getState — A built-in function on your Redux store that returns the whole state tree (e.g., { cart: CartState, userInfo: UserState }).
• typeof store.getState — Tells TypeScript: "Look at the function signature of store.getState." (In TypeScript, typeof converts a real JavaScript value/function into a type).
• ReturnType<...> — A built-in TypeScript helper that extracts only what that function returns (the state object).
• Result: Whenever you add a new slice to configureStore, RootState updates itself automatically.

2. export type AppDispatch = typeof store.dispatch;

This extracts the exact type of your store's dispatch function.
• typeof store.dispatch — Captures everything your store's dispatch can accept, including normal slice actions and any middleware (like Redux Toolkit's built-in thunk middleware).
• Result: When passed to useAppDispatch, TypeScript knows your store supports async thunks and checks that dispatched actions are valid.
 */
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export default store;
