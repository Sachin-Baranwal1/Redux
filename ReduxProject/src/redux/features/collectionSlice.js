import { createSlice } from "@reduxjs/toolkit";
import { Bounce, toast, Zoom } from 'react-toastify';

const initialState = {
    items: JSON.parse(localStorage.getItem('collection')) || []
}
const collectionSlice = createSlice(
    {
        name: 'collection',
        initialState,
        reducers: {
            addCollection: (state, action) => {
                const alreadyExist = state.items.find(
                    item => item.id === action.payload.id
                )

                if (!alreadyExist) {
                    state.items.push(action.payload);
                    localStorage.setItem('collection', JSON.stringify(state.items))
                }

            },
            removeCollection: (state, action) => {
                state.items = state.items.filter(
                    item => item.id !== action.payload
                )
                localStorage.setItem('collection', JSON.stringify(state.items))
            },
            clearCollection: (state) => {
                state.items = []
                localStorage.removeItem('collection');
            },
            addToast: () => {
                toast.success('Added To Clipboard ✅', {
                    position: "top-right",
                    autoClose: 200,
                    hideProgressBar: true,
                    closeOnClick: false,
                    pauseOnHover: true,
                    draggable: true,
                    progress: undefined,
                    theme: "light",
                    transition: Bounce,
                });
            },
            removeToast: () => {
                toast.error('Removed From Collection ❌', {
                    position: "top-right",
                    autoClose: 200,
                    hideProgressBar: true,
                    closeOnClick: false,
                    pauseOnHover: true,
                    draggable: true,
                    progress: undefined,
                    theme: "light",
                    transition: Bounce,
                });
            },
            
            
        }
    }
);

export const { addCollection,removeToast, clearCollection, addToast, removeCollection } = collectionSlice.actions;
export default collectionSlice.reducer;
