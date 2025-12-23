
// import express from 'express'

// const app=express();

// app.use(express.json());



// let students=[
//     {
//         regNo:1,
//         name:'bino',
//         dept:'AIDS'
//     },
//     {
//         regNo:2,
//         name:'thaniga',
//         dept:'MECH'
//     },
// ];

// app.get('/',(req,res)=>{
//     res.send('hello bino epti eruka....!')

// });

// app.get('/students',(req,res)=>{
//     res.json(students)

// })
// app.post('/students',(req,res)=>{
//     let data=req.body;
//     if(!data){
//     res.status(400).send('required field is missing')
//     }
//     students.push(data)
//     res.status(200).send('students details added successfully....')
// });
// app.put('/students/:reg',(req,res)=>{
//     const reg= Number(req.params.reg)
//     let st=students.find(s=> s.regNo==reg)
//     console.log(st);
//     st.dept=req.body.dept;
//     st.name=req.body.name;
//     res.send('students updated');

// });

// app.delete('/students/:reg',(req,res)=>{
//     const reg=Number(req.params.reg)
//     students=students.filter(s=>s.regNo!=reg)
//     res.send('students details deleted')
// })



// app.listen(3000,()=>{
//     console.log('server started at port number 3000');
// });


import express from 'express'
import cors from 'cors'
const app=express();
app.use(express.json())
app.use(cors())
let products=[
    {
        id:1,
        name:"Sun Sreen",
        price:500,
        category:"Beauty"
    },
    {
        id:2,
        name:"Kajal",
        price:200,
        category:"Beauty",
    },
    {
        id:3,
        name:"Lipstic",
        price:250,
        category:"Beauty",
    },
    {
        id:4,
        name:"Headphone",
        price:1200,
        category:"Electronics",
    },
    {
        id:5,
        name:"Speaker",
        price:3000,
        category:"Electronics",
    },
    {
        id:6,
        name:"Smart Watch",
        price:2000,
        category:"Electronics",
    },
    {
        id:7,
        name:"Criket Bat",
        price:400,
        category:"Sports",
    },
    {
        id:8,
        name:"Foot Ball",
        price:400,
        category:"Sports",
    },
    {
        id:9,
        name:"Shuttlecocks",
        price:500,
        category:"Sports",
    },
    {
        id:10,
        name:"Silk Saree",
        price:400,
        category:"Clothes",
    },
    {
        id:11,
        name:"ShapeWear",
        price:800,
        category:"Clothes",
    },
    {
        id:12,
        name:"Momfit Gean",
        price:900,
        category:"Clothes",
    },    
];
app.get("/",(req,res)=>{
    res.send("Product API Running");
});
app.get('/products',(req,res)=>{
    res.json(products);
 });
 app.get("/products/:id",(req,res)=>{
    let id=Number(req.params.id);
    let pro=products.find(p=>p.id==id);
    res.json(pro);
 });
 app.post('/products',(req,res)=>{
    let data=req.body;
    if(!data){
        res.status(400).send('Required file is missing')
    }
    data.id=Number(data.id);
    products.push(data)
    res. status(200).send('Products details added successfully')
 });
 app.put('/products/:id',(req,res)=>{
    const id= Number(req.params.id);
    let pt=products.find(s=> s.id==id)
    console.log(pt);
    pt.price=req.body.price;
    pt.name=req.body.name;
    pt.category=req.body.category;
    res.json(pt);
    res.send('Product updated')
 });
 app.delete('/products/:id',(req,res)=>{
    const id=Number(req.params.id)
     const pt=products.filter(s=> s.id!=id)
     products=pt;
     res.send('Product Details Deleted')
});
app.get('/products/price1000',(req,res)=>{
    const r = products.filter(p => p.price < 1000);
  res.json(r);
});
app.get('/products/category',(req,res)=>{
    const c = products.filter(p => p.category=='Electronics');
  res.json(c);
});


 //start the server in port 2000
app.listen(3000,()=>{
    console.log('server started at port number 3000');
});