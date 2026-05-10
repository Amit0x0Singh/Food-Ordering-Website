import { useContext } from 'react'
import './placeorder.css'
import { StoreContext } from '../../context/storeContext'

const PlaceOrder = () => {

  const { getTotalCartAmount } = useContext(StoreContext);

  return (
    <form className='place-order'> 
    
      <div className="place-order-left">
        <p className='title'>Delivery Information</p>
        <div className="multi-field">
          <input type="text" placeholder='First Name' />
          <input type="text" placeholder='Last Name' />
        </div>
        <input type="text" placeholder='Email Address' />
        <input type="text" placeholder='Street' />
        <div className="multi-field">
          <input type="text" placeholder='City' />
          <input type="text" placeholder='State' />
        </div>
        <div className="multi-field">
          <input type="text" placeholder='Zip Code' />
          <input type="text" placeholder='Country' />
        </div>
        <input type="text" placeholder='Phone No' />
      </div>

      <div className="place-order-right">
        <div className='cart-bottom'>
          <div className='cart-total'>
            <h2>Cart Total</h2>
            <div>
              <div className="cart-total-details">
                <p>Sub Total :</p>
                <p>${getTotalCartAmount()}</p>
              </div>
              <hr />
              <div className="cart-total-details">
                <p>Delivery :</p>
                <p>${2}</p>
              </div>
              <hr />
              <div className="cart-total-details">
                <p>Total :</p>

                <p>${getTotalCartAmount() === 0 ? 0 : getTotalCartAmount() + 2}</p>
              </div>
            </div>
            <button  >PROCEED TO PAYMENT</button>
          </div> 
        </div> 
      </div> 

    </form>
  )
}

export default PlaceOrder
