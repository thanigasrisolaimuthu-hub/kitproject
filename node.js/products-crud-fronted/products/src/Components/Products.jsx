import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Products = () => {
   
    
    const [product, setProducts] = useState([]);
    const[id,setId]=useState('')
    const[name,setName]=useState('')
    const[price,setPrice]=useState(0)
    const[category,setCategory]=useState()

    const fetchProducts = async () => {
    let response = await axios.get("http://localhost:3000/products");
    console.log(response.data);
    setProducts(response.data)
     };

     useEffect(() => {
        fetchProducts();
    }, []) 

    async function handleSubmit(e){
        e.preventDefault();
        const detail={
            id,
            name,
            price,
            category,
        };
        let response=await axios.post('http://localhost:3000/products',detail)
        console.log(response.data);
        fetchProducts();
        setId('')
        setName('')
        setCategory('')
        setPrice('')
    }

    async function deleteProduct(id){
        console.log(id);
        let res=await axios.delete(`http://localhost:3000/products/${id}`)
        console.log(res.data);
        fetchProducts();
    }

    const navigate=useNavigate()

    function UpdateForm(id){
        console.log(id);
        navigate(`/update/${id}`)
        }
    

    return (
        <>
        <section>
            <h1>Products</h1>
            <form onSubmit={handleSubmit}>
                
            <input value={id} onChange={(e)=>(setId(e.target.value))} type="number" placeholder='Enter id' />
            <input value={name} onChange={(e)=>(setName(e.target.value))}type="text" placeholder='Enter name' />
            <input value={price} onChange={(e)=>(setPrice(e.target.value))}type="number" placeholder='Enter price' />
            <input value={category} onChange={(e)=>(setCategory(e.target.value))}type="text" placeholder='Enter category' />
            <button>Add</button>

            </form>
            <div className="Products">
                {product.filter(p=>p).map((p,i)=>(
                    <div className="Product" key={i}>
                    <h2>{p.name}</h2>
                    <h5>{p.price}</h5>
                    <p>{p.category}</p>
                    
                    <button onClick={()=> UpdateForm(p.id)}>UpdateForm</button>
                    <button onClick={()=> deleteProduct(p.id)}>Delete</button>
                    </div>
            ))}
            </div>
        
            

        </section>
          
        
        </>
    )
}  

export default Products