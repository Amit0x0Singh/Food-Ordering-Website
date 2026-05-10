import { assets } from '../../assets/assets'
import { StoreContext } from '../../context/storeContext'
import './foodItem.css'
import propTypes from 'prop-types'
import { useContext } from 'react'

const FoodItem = ({ id, name, description, price, image }) => {

    const { cartItems, addToCart, removeFromCart, url } = useContext(StoreContext);

    return (
        <div className='food-item'>
            <div className="food-item-img-container">
                {
                    !cartItems[id]
                        ? <img className='add' onClick={() => addToCart(id)} src={assets.add_icon_green} />
                        : <div className='food-item-counter'>
                            <img onClick={() => removeFromCart(id)} src={assets.remove_icon_red} alt="" />
                            <p>{cartItems[id]}</p>
                            <img onClick={() => addToCart(id)} src={assets.add_icon_green} alt="" />
                        </div>
                }
                <img className='food-item-image' src={url + '/images/' + image} alt="Food Item Image" />
            </div>
            <div className="food-item-info">
                <div className="food-item-name-rating">
                    <p>{name}</p>
                    <img src={assets.rating_starts} alt="" />
                </div>
                <p className="food-item-desc">{description}</p>
                <p className='food-item-price'>${price}</p>
            </div>

        </div>
    )
}

FoodItem.propTypes = {
    index: propTypes.number.isRequired,
    id: propTypes.number.isRequired,
    name: propTypes.string.isRequired,
    description: propTypes.string.isRequired,
    price: propTypes.number.isRequired,
    image: propTypes.string.isRequired
}

export default FoodItem
