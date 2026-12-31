import { getUserAPI } from "./userAPI";
/* It brings the store in only for typing.
 A normal import store makes action file load the store at runtime. 
 store imports the slice, and the slice often imports the action file,
  so a normal import can create a circular import, which gives errors
   like "Cannot access 'store' before initialization".
    import type is erased when the code is built, 
    so no cycle forms, and typeof store.dispatch still works on it.*/
import type store from "../../redux/store";
/*typeof store.dispatch turns the dispatch function into its type,
 Without typeof, TypeScript reports something like "Cannot find namespace 'store'".*/
export const getUserAction = () => async (dis: typeof store.dispatch) => {
  const result = await getUserAPI();
};
