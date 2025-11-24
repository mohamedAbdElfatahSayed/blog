import { createSlice } from"@reduxjs/toolkit";



const commentSlice=createSlice({
    name:'comment',
    initialState:{
        comment:null,
        comments:[]
    },
    reducers:{
      setComments(state,action){
        state.comments=action.payload
      }
    }


})

const commentReducer=commentSlice.reducer;
const commentAction=commentSlice.actions;
export{commentAction,commentReducer}