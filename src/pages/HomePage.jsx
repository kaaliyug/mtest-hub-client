import { useState, useEffect } from 'react'
import axios from "axios"
import ProfileCard from '../components/ProfileCard'
import { axiosInstance } from '../lib/axios'

const HomePage = () => {

    const [goods, setGoods] = useState([])

    useEffect(() => {
        const fetch = async() => {
            try{
            // const res= await axios.get("http://localhost:3003/api")
               const res= await axiosInstance.get("");
               setGoods(res.data)
            } catch(error) {
                console.log(error)
            }
        }
        fetch();
    }, [])


  return (
    <section>
        {goods.length > 0 && (
            <div className="grid">
              {goods.map((good) => (
                <ProfileCard key={good._id} good={good} />
              ))}  
            </div>
        )}
    </section>
  )
}

export default HomePage