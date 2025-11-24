import { createSlice } from"@reduxjs/toolkit";



const profileSlice=createSlice({
    name:'profile',
    initialState:{
        profile:null,
        Loading:false,
        isProfileDeleted:false,
        profiles:[]
    },
    reducers:{
       setProfile(state,action){
        state.profile=action.payload
       },
       setProfilePhoto(state,action){
        state.profile.profilePhoto=action.payload
       },updateProfile(state,action){
         state.profile=action.payload
       },
       setLoading(state){
        state.Loading=true
       },
       clearLoading(state){
        state.Loading=false
       },
        setIsProfileDeleted(state){
        state.isProfileDeleted=true;
        state.Loading=false
       },
       clearIsProfileDeleted(state){
        state.isProfileDeleted=false;
       },
       setusers(state,action){
            state.profiles=action.payload
        }

      }
})

const profileReducer=profileSlice.reducer;
const profileAction=profileSlice.actions;
export{profileAction,profileReducer}