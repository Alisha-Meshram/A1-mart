import axios from "axios"
import { useEffect, useState } from "react"

import Cardesh from "../components/Cards"


const Home = ({setcart,addWishlist}) => {
    const [data, setData] = useState([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")

    const getData = async () => {
        try {
            setLoading(true)

            const res = await axios.get('https://fakestoreapi.com/products')
            setData(res.data)

        } catch (error) {
            setError(error.message)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        getData()
    }, [])




    return (
        <div className="container-fluid">


           


                <div className="row justify-content-center gap-4" style={{ height: '100vh' }} >
                    {
                        data.map(function (items) {

                            return <Cardesh setcart={setcart} {...items} key={items.id} addWishlist={addWishlist} />
                            
                        })
                    }
                </div>

            





        </div>
    )
}

export default Home