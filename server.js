const express=require("express");
const app=express();
const   port=3000

const items=[
    {
        id:1,
        title:"JavaScript notes",
        type:"note",
        content:"It is a programming language"
    },
    {
        id:2,
        title:"GitHub",
        type:"link",
        content:"https://github.com"
    },
    {
        id:3,
        title:"Leetcode",
        type:"link",
        content:"https://leetcode.com"
    },
    {
        id:4,
        tile:"CodeChef",
        type:"link",
        content:"https://codechef.com"
    },
    {
        id:5,
        title:"Node.js Notes",
        type:"note",
        content:"Node.js is used in backend development."
    }
];
app.get("/",(req,res)=>{
    res.json({
        message:"API is running "
    });
})
app.get("/api/items/:id",(req,res)=>{
    const id=Number(req.params.id);
    const item=items.find(item=>item.id===id);
    if(!item){
        return res.status(404).json({
            error:"Item not found"
        });
    }
    res.json(item);
})
app.get("/api/stats",(req,res)=>{
    const notes=items.filter(item=>item.type=="note").length
    const links=items.filter(item=>item.type=="link").length
    res.json({
        totalItems:items.length,
        notes:notes,
        links:links
    })
})
app.listen(port,()=>{
      console.log(`Server is listening on http://localhost:${port}`);
})
app.get("/api/items",(req,res)=>{
    const type=req.query.type;
    if(type){
        const fi=items.filter(item=>item.type==type)
        return res.json(fi);
    }
    res.json(items)
})