import React, { useState } from 'react'

const ProductList = ({ products, setProducts }) => {

    const [searchItem, setSearchItem] = useState('')

    // function handleChange(e) {
    //     // setSearchItem(e.target.value)
    //     let val = e.target.value
    //     // const filteredData = products.filter(prod => prod.productname.toLowerCase() === val.toLowerCase())
    //     // console.log(filteredData)
    //     // if (filteredData.length > 0) {
    //     //     setProducts(filteredData)
    //     // }
    //     setProducts(prod=>{
    //        let arr=products.filter(prod => prod.productname.toLowerCase() === val.toLowerCase())
    //        return
    //     })
    // }

    function handleChange(e) {
        setSearchItem(e.target.value)
    }

    const filteredData = products.filter(prod =>
        prod.productname.toLowerCase().includes(searchItem.toLowerCase())
    )


    return (
        <div>
            <h2>Products List:</h2>
            <input type="search" placeholder='search..' onChange={handleChange} />
            <ul>

                {
                    filteredData.map((data) => (
                        <div key={data.id}>
                            <li key={data.id}>{data?.productname} {data?.price} {data?.description} <img src={data?.photo} alt={data?.productname} width={100} /></li>
                        </div>
                    ))
                }
            </ul>
        </div>
    )
}

export default ProductList