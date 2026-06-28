import React, { useState ,useEffect} from 'react'
import './App.css'
import axios, {Axios} from 'axios'

const App = () => {

  const[products,setProducts]=useState([])

  const[visibleCount,setVisibleCount]=useState(10)

 const[error,setError]=useState("")

 useEffect(()=>{
  const fetchProducts=async()=>{
   try{
    const res=await axios.get("https://fakestoreapi.com/products")
  setProducts(res.data)
   }
   catch(err){
    setError("failed to load data")
   }
 }
fetchProducts()
 },[])
 const showMore=()=>{
  setVisibleCount((prev) =>prev + 10)
 }
 const visibleProducts=products.slice(0,visibleCount)
 console.log(visibleProducts)
  return (
    <div className='main'>
      <h1 className='shop-title'>React Shop</h1>
      {error && <p>{error}</p>}
      <div className='productContainer'>
        {visibleProducts.map((product)=>(
          <div key={product.id} className='product-card'>
            <img src={product.image} alt=""/>
           <h3>{product.title}</h3>
           <p className='category'>{product.category}</p>
           <p className='price'>{product.price}</p>
          </div>
        ))}
      </div>
      {visibleCount <products.length && (
        <button onClick={showMore} className='show-more-button'>ShowMore</button>
      )}
    </div>
  )
}

export default App
