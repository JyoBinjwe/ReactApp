import React from 'react'
import cart from "./assets/cart.png"
import mobile from "./assets/mobile.jpeg"
import { useDispatch, useSelector } from 'react-redux'
const App = () => {
  const dispatch=useDispatch();
  const count=useSelector(state=>state)
  return (
    <>
    <div id="menu">
      <h1>Mobile Page</h1>
      <p>
        <img src={cart} alt="" width={100} />
        <span id="count">{count}</span>
      </p>
      </div>
    <div className="details">
      <div>
      <img src={mobile} alt="" width="300" />
      </div>
      <div className="btn">
      <button onClick={(e)=>dispatch({type:'addToCart'})}>Add To Cart</button>
      <button onClick={(e)=>dispatch({type:'removeToCart'})}>Remove To Cart</button>
      </div>
    </div>
    </>
  )
}

export default App
