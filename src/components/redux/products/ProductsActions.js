import { FETCH_ERROR,FETCH_SUCCESS,FETCH_REQUEST } from "./ProductsTypes"
import axios from 'axios';
export const fetchError=(error)=>{
    return {
        type:FETCH_ERROR,
        payload:error
    }
}

export const fetchSuccess=(product)=>{
    return {
        type:FETCH_SUCCESS,
        payload:product
    }
}

export const fetchRequest=()=>{
    return {
        type:FETCH_REQUEST
    }
}

export const fetchProducts=()=>{
    return(dispatch=>{
        dispatch(fetchRequest());
        axios.get('https://jsonplaceholder.typicode.com/posts')
        .then(res=>{
            let products=res.data.map(item=>item.title)
            dispatch(fetchSuccess(products))
        })
        .catch(err=>{
            dispatch(fetchError(err))
        })
    })
}