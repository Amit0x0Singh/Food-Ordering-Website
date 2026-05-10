import { useContext } from 'react'
import './foodDisplay.css'
import { StoreContext } from '../../context/storeContext' 
import propTypes from 'prop-types'
import FoodItem from '../foodItem/foodItem'

const FoodDisplay = ({ category }) => {

    const { foodList } = useContext(StoreContext)

    return (
        <div className='food-display' id='food-display'>
            <h2>Top dishes near you</h2>
            <div className='food-dispaly-list'>
                {foodList.map((item, index) => {
                    if(category === 'All' || category === item.category)
                    return (<FoodItem key={index} id={item._id} name={item.name} description={item.description} price={item.price} image={item.image} />)
                })}
            </div>
        </div>
    )
}

FoodDisplay.propTypes = {
    category: propTypes.string
}

export default FoodDisplay
