import { useContext } from "react"
import { CartContext } from "../store"
import Cart from "./Cart"

export default function Navbar() {
  const[state] = useContext(CartContext);
    return(
        <nav className="navbar navbar-expand-lg bg-body-tertiary ">
        <div className="container-fluid">
          <a className="navbar-brand" href="#">甜點店</a>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              {/* 這裡可以加上更多導覽連結 */}
            </ul>
            <button className="btn btn-outline-success position-relative" type="button">購物車
              <span className="badge text-bg-danger position-absolute top-0 start-100 translate-middle">{state.cartList.length}</span>
            </button>
          </div>
        </div>
      </nav>
    )
}