const express=require('express');
const router=express.Router();

router.get('/',(req,res)=>{
   let products=[
    {name:"Melon",price:2.5 ,id:1},
    {name:"Apple",price:1.5,id:2},
    {name:"Banana",price:0.5,id:3}
   ]
   res.json(products);
});
module.exports=router;