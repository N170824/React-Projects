import { useEffect } from "react";
import { fetchProducts } from "./redux";
import { connect } from "react-redux";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
function ProductsContainer(){
    
    const products=useSelector(state=>state.product)
    const dispatch=useDispatch();

    useEffect(()=>{
        dispatch(fetchProducts())
    },[])

    return (
        <>
            {products.loading && <p>Loading ............</p>}
            {products.error && <p>Error ............</p>}
            {products.products && products.products.length > 0 && (
            <ul>
                {products.products.map((title, index) => (
                <li key={index}>{title}</li>
                ))}
            </ul>
            )}
        </>
    )
}

// const mapStateToProps=(state)=>{
//     return{
//        products:state.product

//     }
// }
 
// const mapDispatchToProps=(dispatch)=>{
//     return{
//         fetchProducts:()=>dispatch(fetchProducts())
//     }
// }

// export default connect (mapStateToProps,mapDispatchToProps)(ProductsContainer);

export default ProductsContainer;
