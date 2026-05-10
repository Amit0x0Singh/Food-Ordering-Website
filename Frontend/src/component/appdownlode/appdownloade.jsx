import { assets } from '../../assets/assets'
import './appdownloade.css'


const AppDownloade = () => {
    return (
        <div className='app-download' id='app-download'>
            <p>For Bettter Exprience Download <br /> Tomato App</p>
            <div className='app-downloade-paltforms'>
                <img src={assets.play_store} alt="" />
                <img src={assets.app_store} alt="" />
            </div>

        </div>
    )
}

export default AppDownloade
