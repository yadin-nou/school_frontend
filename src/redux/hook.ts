/*Those two lines create pre-typed versions of React-Redux's hooks so TypeScript automatically knows the shape of your store (RootState) and your dispatch function (AppDispatch) across every component.

Line-by-Line Breakdown

1. useDispatch.withTypes<AppDispatch>()
	• What it does: Takes the generic useDispatch hook from react-redux and locks in your store's exact AppDispatch type.
	• Why it matters: If you later dispatch async thunks (createAsyncThunk), standard useDispatch complains because it only expects plain action objects. useAppDispatch knows how to handle both regular actions and thunks.
2. useSelector.withTypes<RootState>()
	• What it does: Takes the generic useSelector hook and tells it that state will always match your RootState blueprint.
	• Why it matters: Without it, TypeScript guesses state is unknown and throws an error whenever you write state.userInfo or state.cart. With useAppSelector, state is automatically typed—plus you get autocomplete for all your slices.
 You export these two custom hooks (useAppDispatch and useAppSelector) from a central hooks.ts file so you only have to connect your store types once, instead of importing RootState and manually writing (state: RootState) in every single React component.

Standard Hook	Pre-Typed Hook	Result in Component
useSelector((state) => ...)	useAppSelector((state) => ...)	state is automatically RootState (no : RootState needed)
useDispatch()	useAppDispatch()	Knows your store's exact actions and async thunks

    */
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "./store";

export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();
