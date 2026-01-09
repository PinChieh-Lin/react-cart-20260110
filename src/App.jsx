import { useReducer, useState } from 'react'
import { useContext } from 'react';
import { CartContext } from './store.jsx'
import Navbar from './components/Navbar'
import Products from './components/Products'
import Cart from './components/Cart'
// import viteLogo from '/vite.svg'
// import './App.css'

function App() {
  // const [count, setCount] = useState(0)
  const cartReducer = useReducer((state, action) => {
    const cartList = [...state.cartList];
    //1.先取得目前的購物車目標品項的索引
    const index = cartList.findIndex((item) => item.id === action.payload.id);
    console.log(index);
    console.log(action);  
    switch (action.type) {
      case 'ADD_TO_CART':
        if (index === -1) {
          //表示購物車內沒有此商品，直接加入購物車
          cartList.push(action.payload);
        } else {
          //表示購物車內已有此商品，更新數量即可
          cartList[index].quantity += action.payload.quantity;
        }
        //計算總金額
        // const array = cartList.map((item)=>{
        //   return item.price * item.quantity
        // });
        // // console.log(array);
        // const total = array.reduce((a,b)=>{
        //   return a + b
        // },0);
        // console.log(total);

        // const total = calculateTotalPrice(cartList);

        return{
          ...state,
          cartList,
          total: calculateTotalPrice(cartList),
        };
        case 'CHANGE_CART_QUANTITY':
          cartList[index].quantity = action.payload.quantity;
          return {
            ...state,
            cartList,
            total: calculateTotalPrice(cartList),
          };
          case 'REMOVE_CART_ITEM':
            cartList.splice(index, 1);
            return {
              ...state,
              cartList,
              total: calculateTotalPrice(cartList),
            };
      default:
        return state
    }
  }, {
    cartList: [],
  });
  
  return (
    <CartContext.Provider value={cartReducer}>
      <Navbar></Navbar>
      <div className="container mt-4">
        {/* 主要內容區域 */}
        <div className="row">
          <div className="col-md-7">
            <Products></Products>
          </div>
          <div className="col-md-5">
            <Cart></Cart>
          </div>
        </div>
      </div>
    </CartContext.Provider>
  )
}

export default App
function calculateTotalPrice(cartList) {
  return cartList.map((item) => item.price * item.quantity).reduce((a, b) => a + b, 0);
}

