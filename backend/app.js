const app = require('express');

const abhinav = app();


// #api createion

abhinav.get('/new',(req,res)=>{
    res.send('abhinav kesa hai');
})

// new api of abhinav name

abhinav.get('/new/name',(req,res)=>{
    res.send('Name of student is abhinav');
});


abhinav.get('/new/name/section',(req,res)=>{
    res.send('Name of student is section is ECE');
});

abhinav.listen(5000,()=>{
    console.log('server is running on port 5000');
})