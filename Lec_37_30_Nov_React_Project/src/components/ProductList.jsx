import React, { useState } from 'react'

const ProductList = ({ products, setProducts,handleDelete }) => {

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

            <input
                type="search"
                placeholder="Search..."
                onChange={handleChange}
            />

            <table border="1" style={{margin:'auto',textAlign:'center'}} >
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Product Name</th>
                        <th>Price</th>
                        <th>Description</th>
                        <th>Photo</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    {filteredData.map((data) => (
                        <tr key={data.id}>
                            <td>{data.id}</td>
                            <td>{data?.productname}</td>
                            <td>{data?.price}</td>
                            <td>{data?.description}</td>
                            <td>
                                <img
                                    src={data?.photo}
                                    alt={data?.productname}
                                    width="100"
                                />
                            </td>
                            <td><button onClick={()=>handleDelete(data.id)}>Delete</button></td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default ProductList