import { createSlice } from"@reduxjs/toolkit";



const categorySlice=createSlice({
    name:'category',
    initialState:{
        categories:[],
        category:null
    },
    reducers:{
    getCategories(state,action){
        state.categories=action.payload
    },
    AddCategory(state,action){
        state.category.push(action.payload)
    },
    deleteCategory(state,action){
        state.categories.filter(c=>c._id !==action.payload)
    }
    }


})

const categoryReducer=categorySlice.reducer;
const categoryAction=categorySlice.actions;
export{categoryAction,categoryReducer}