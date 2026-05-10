import { assets } from '../../assets/assets'
import './footer.css'

const Footer = () => {
    return (
        <div className='footer' id='footer'>
            <div className='footer-content'>
                <div className='footer-content-left'>
                    <img src={assets.logo} alt="" />
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Vitae soluta sint doloribus suscipit amet minima. Possimus, quod deserunt commodi porro ab quis ea excepturi adipisci a, at libero. Commodi, asperiores?</p>
                    <div className="footer-social-Link">
                        <img src={assets.facebook_icon} alt="" />
                        <img src={assets.twitter_icon} alt="" />
                        <img src={assets.linkedin_icon} alt="" />
                    </div>
                </div>
                <div className='footer-content-center'>
                    <h2>COMPANY</h2>
                    <ul>
                        <li>Home</li>
                        <li>About Us</li>
                        <li>Privacy Policy</li>
                        <li>Delivery</li>
                    </ul>
                </div>
                <div className='footer-content-right'>
                    <h2>GET IN TOUCH</h2>
                    <ul>
                        <li>+1-212-565-1925</li>
                        <li>contect@tomato.com</li>
                    </ul>
                </div> 
            </div> 
            <hr />
            <h2 className='footer-copyright'>Copyright 2024 &copy; Tomato.com - All Right Reserved. </h2>
        </div>
    )
}

export default Footer
