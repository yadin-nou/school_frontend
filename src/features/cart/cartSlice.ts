import { createSlice, PayloadAction } from "@reduxjs/toolkit";

// Define the shape of a single cart item (adjust fields to match your data)
type CartItem = {
  _id: string;
  name?: string;
  class?: string;
  price?: number;
  qty?: number;
};

//  Define the shape of your slice state
type CartState = {
  cart: CartItem[];
};

//Apply CartState to initialState so `cart` isn't inferred as `never[]`
/*This is the most important part. Without : CartState, TypeScript looks at cart: [] and guesses:
"This array starts empty, so it must stay empty forever (never[])."
Then later, when you try to add an item or check item._id, TypeScript throws an error because it thinks nothing can ever be inside cart.
By adding : CartState, you are telling TypeScript:
"Even though cart is empty right now, it is allowed to hold CartItem objects later."
 */
const initialState: CartState = {
  cart: [],
};
const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    //Tells setCart what object structure to expect when you dispatch setCart(item).
    setCart: (state, action: PayloadAction<CartItem>) => {
      state.cart = [...state.cart, action.payload];
    },
    removeCart: (state, action: PayloadAction<string>) => {
      state.cart = state.cart.filter((item) => item._id !== action.payload);
    },
    emptyCart: (state) => {
      state.cart = [];
    },
  },
});
const { reducer, actions } = cartSlice;
export const { setCart, removeCart, emptyCart } = actions;
export default reducer;
