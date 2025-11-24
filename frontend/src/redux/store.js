import {configureStore } from '@reduxjs/toolkit'
import { authReducer } from './ApiCalls/AuthCall'
import { profileReducer } from './ApiCalls/profileApiCall';
import { postReducer } from './ApiCalls/postApiCall';
import { categoryReducer } from './ApiCalls/CategoryApiCall';
import { commentReducer } from './ApiCalls/CommentApiCall';
import { passwordReducer } from './ApiCalls/passwordApiCall';


const store=configureStore({
    reducer:{
        auth:authReducer,
        profile:profileReducer,
        post:postReducer,
        category:categoryReducer,
        comment:commentReducer,
        password:passwordReducer
    }
})
export default store;