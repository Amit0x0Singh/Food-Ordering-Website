import './order.css'
import PropType from 'prop-types'

const Order = ({url}) => {
    return (
        <div>
           <p>{url}</p>
        </div>
    )
}

Order.propTypes = {
    url : PropType.string.isRequired
}

export default Order
