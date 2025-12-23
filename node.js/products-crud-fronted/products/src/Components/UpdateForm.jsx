import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useNavigate ,useParams } from 'react-router-dom';

const UpdateForm = () => {
    let value=useParams();
    const [id, setId]=useState(value.id);

    const [name, setName]=useState("");
    const [price, setPrice]=useState(0);
    const [category, setCategory]=useState("");

    async function fetchPro(){
        let res = await axios.get(`http://localhost:3000/products/${id}`);
        setName(res.data.name);
        setPrice(res.data.price);
        setCategory(res.data.category);
    }

    const navigate=useNavigate();
    const handleUpdate=async(e)=>{
        e.preventDefault();
        const detail={
            name,
            price,
            category,
        };
        let res=await axios.put(`http://localhost:3000/products/${id}`,detail);
        console.log(res.data);
        navigate("/");
    };

    useEffect(()=>{
        fetchPro();
    },[]);
  return (
    <>
    <section>
        <h1>Update Form-{id}</h1>
        <form onSubmit={handleUpdate}>
                
            <input value={name} onChange={(e)=>(setName(e.target.value))}type="text" placeholder='Enter name' />
            <input value={price} onChange={(e)=>(setPrice(e.target.value))}type="number" placeholder='Enter price' />
            <input value={category} onChange={(e)=>(setCategory(e.target.value))}type="text" placeholder='Enter category' />
            <button>Save</button>

            </form>
    </section>
      
    </>
  );
};

export default UpdateForm;
