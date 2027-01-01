import { createSlice } from "@reduxjs/toolkit";

//can import to use when need it as type reference
export type Users = {
  _id?: string;
  email: string;
  fName: string;
  lName: string;
  phone: string;
  role: string;
};

type UserState = {
  user: Users | null;
  allUsers: Users[];
};

const initialState: UserState = {
  user: {} as Users, // if initialize with null, just user:null
  allUsers: [],
};
const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setUser: (state, action) => {
      state.user = action.payload;
    },
    setAllUsers: (state, action) => {
      state.allUsers = action.payload;
    },
  },
});
const { reducer, actions } = userSlice;
export const { setUser, setAllUsers } = actions;
export default reducer;
