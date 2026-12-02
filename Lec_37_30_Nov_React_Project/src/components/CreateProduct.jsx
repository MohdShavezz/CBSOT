import React, { useState } from 'react'
import ProductList from './ProductList';

const CreateProduct = () => {

    const [products, setProducts] = useState(JSON.parse(localStorage.getItem('products')) || [])

    function handleSubmit(e) {
        e.preventDefault()
        const form = e.currentTarget;
        const formData = new FormData(form);
        const productData = Object.fromEntries(formData.entries());
        const { productname, price, description, photo } = productData
        // validation check 
        if (!productname || !price || !description || !photo) {
            alert('enter all fields')
            return
        }
        //prod add 
        productData.id = products.length + 1
        // productData
        const updatedList = [...products, productData] // [{},{}  ... {}]

        localStorage.setItem('products', JSON.stringify(updatedList))

        setProducts(prods => ([
            ...prods,
            productData
        ]))
        form.reset();


    }

    function handleDelete(prodId) {
        const prods=products.filter(p=>p.id!=prodId)
        setProducts(prods)
        localStorage.setItem('products',JSON.stringify(prods))
    }

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <input type="text" name='productname' placeholder='product name' /> <br />
                <input type="text" name='price' placeholder='price' /> <br />
                <input type="text" name='description' placeholder='description' /> <br />
                <input type="text" name='photo' placeholder='enter image url' /> <br />
                <button type='submit'>Add</button>
            </form>


            <ProductList
                products={products}
                setProducts={setProducts}
                handleDelete={handleDelete}
            />
        </div>


    )
}

export default CreateProduct