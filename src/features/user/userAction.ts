import { getUserAPI } from "./userAPI";
/* It brings the store in only for typing.
 A normal import store makes action file load the store at runtime. 
 store imports the slice, and the slice often imports the action file,
  so a normal import can create a circular import, which gives errors
   like "Cannot access 'store' before initialization".
    import type is erased when the code is built, 
    so no cycle forms, and typeof store.dispatch still works on it.*/
import type { Dispatch } from "@reduxjs/toolkit";
import { removeSessionStorage } from "../../localStorage/storage";
import { setUser } from "./userSlice";
import { AutoLoginAuthUser } from "../auth/authAction";
/*typeof store.dispatch turns the dispatch function into its type,
 Without typeof, TypeScript reports something like "Cannot find namespace 'store'".*/
// note: no "() =>" in front of async (dis:Dispatch)
//because we will call getUserAction(dispatch) by use dispatch as argurment dispatch object
//You pass dispatch into the function,
//  and the function calls it itself with real action objects (setUser(...)). The function's result comes back from await, so user is the ApiResult.
/*Compare the two changes:
  - Before (thunk):	Definition:	() => async (dis) => {...}, Call:	dispatch(getUserAction())
  - After (plain function): Definition: async (dis) => {...}, Call:getUserAction(dispatch) 
*/
export const getUserAction = async (dis: Dispatch) => {
  const user = await getUserAPI();
  if (user?.status === "error" && user?.message === "jwt expired") {
    removeSessionStorage("accessJWT");
    AutoLoginAuthUser(dis);
    console.log(user?.message, "expired in getUserAction");
    return;
  }
  if (user?.status === "error") {
    console.log(user?.message, "error in getUserAction ");
    return;
  }
  if (user?.status === "success") {
    dis(setUser(user?.payload));
    // console.log(user?.payload);
  }
  //console.table(user);
  return user;
};
