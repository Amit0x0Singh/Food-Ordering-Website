import './home.css'
import Header from '../../component/header/header'
import ExploreMenu from '../../component/exploremenu/exploremenu'
import { useState } from 'react'
import FoodDisplay from '../../component/foodDisplay/foodDisplay'
import AppDownloade from '../../component/appdownlode/appdownloade'


const Home = () => {
  const [category, setCategory] = useState("All")

  return (
    <div>
      <Header />
      <ExploreMenu category={category} setCategory={setCategory} />
      <FoodDisplay category={category} />
      <AppDownloade />
    </div>
  )
}

export default Home
