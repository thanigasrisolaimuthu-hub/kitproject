
// import express from 'express'

// const app=express();

// app.use(express.json());



// let company=[
//     {
//         productID:1,
//         name:'fan',
//         price:999,
//         category:'furniture',
//     },
//     {
//       productID:2,
//         name:'kettle',
//         price:800,
//         category:'furniture',   
//     },
// ];

// app.get('/',(req,res)=>{
//     res.send('hello bino epti eruka....!')

// });

// app.get('/company',(req,res)=>{
//     res.json(company)

// })
// app.post('/company',(req,res)=>{
//     let data=req.body;
//     if(!data){
//     res.status(400).send('required field is missing')
//     }
//     company.push(data)
//     res.status(200).send('company details added successfully....')
// });
// app.put('/company/:productID',(req,res)=>{
//     const product= Number(req.params.product)
//     let cp=company.find(c=> c.productID==product)
//     console.log(cp);
//     cp.price=req.body.price;
//     cp.name=req.body.name;
//     cp.category=req.body.category
//     res.send('company updated');

// });

// app.delete('/company/:productID',(req,res)=>{
//     const product=Number(req.params.product)
//     company=company.filter(c=>c.productID!=product2)
//     res.send('company details deleted')
// })




// app.listen(3000,()=>{
//     console.log('server started at port number 3000');
// });

// import express, { response } from 'express'
// const app=express();
// app.use(express.json());
// let products=[
//     {
//         id:101,
//         name:'mac',
//         price:200000,
//         category:'electronic'
//     },
//      {
//         id:102,
//         name:'lipstick',
//         price:200,
//         category:'beauty'
//     },
//      {
//         id:103,
//         name:'maskara',
//         price:700,
//         category:'beauty'
//     },
//      {
//         id:104,
//         name:'del-lap',
//         price:80000,
//         category:'electronic'
//     },
//      {
//         id:105,
//         name:'sofa',
//         price:40000,
//         category:'home'
//     },
//      {
//         id:106,
//         name:'maxy',
//         price:1000,
//         category:'dress'
//     },
//      {
//         id:107,
//         name:'kitchen-decor',
//         price:3000,
//         category:'home'
//     },
//      {
//         id:108,
//         name:'dumbles',
//         price:200000,
//         category:'fitness'
//     },
//      {
//         id:109,
//         name:'jacket',
//         price:9000,
//         category:'dress'
//     },
//      {
//         id:110,
//         name:'i-phone',
//         price:89000,
//         category:'electronic'
//     }
// ]
// app.get('/products',(req,res)=>{
//     res.json(products)
// })
// app.post('/products',(req,res)=>{
//     let data=req.body;
//     if(!data){
//         res.status(400).send('give proper details')
//     }
//     products.push(data)
//     res.status(200).send('data sent successfully.....')
// })
// app.put('/products/:id',(req,res)=>{
//     const id=Number(req.params.id);
//     const p=products.find(prod=>prod.id===id)
//     console.log(p);
//     p.price=req.body.price;
//     res.send('price updated successfully')
    
// })
// app.delete('/products/:prd',(req,res)=>{
//     const prd=Number(req.params.prd)
//     products=products.filter(s=>s.id!=prd)
//     res.send('product deleted successfully')
// })
// app.get('/products/price1000',(req,res)=>{
//     const r = products.filter(p => p.price < 1000);
//   res.json(r);
// })
// app.get('/products/category',(req,res)=>{
//     const c = products.filter(p => p.category=='electronic');
//   res.json(c);
// })
// app.listen(4000,()=>{
//     console.log('server started at 4000');
    
// })