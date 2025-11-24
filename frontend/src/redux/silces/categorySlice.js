import { toast } from "react-toastify";
import { request } from "../../utils/requset";
import { categoryAction } from "../ApiCalls/CategoryApiCall";

//get all categories

export const getAllCategories = () => async (dispatch,getState) => {
  try {
    const {data} = await request.get(`/api/categories`
       
    );
    dispatch(categoryAction.getCategories(data));
  } catch (err) {
            toast.error(err.response.data.message);
  }
};
//create category
export const createCategory=(newCate)=>async(dispatch,getState)=>{
  try {
    const {data}=await request.post('/api/categories',newCate,{
      headers:{
        Authorization:"Bearer "+getState().auth.user.token
      }

    })
     dispatch(categoryAction.AddCategory(data))
  } catch (error) {
    toast.error(error?.response?.data?.message)
  }
}
//delete category
export const deleteCategory=(categoryId)=>async(dispatch,getState)=>{
  try {
    const {data}=await request.delete(`/api/categories/${categoryId}`,{
      headers:{
        Authorization:"Bearer "+getState().auth.user.token
      }

    })
     dispatch(categoryAction.deleteCategory(data))
     toast.success(data.message)
  } catch (error) {
    toast.error(error?.response?.data?.message)
  }
}
