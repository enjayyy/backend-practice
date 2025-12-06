const express = require ('express')
const app = express()

const PORT = 5001

app.use(express.json())

app.post('/echo', (req, res)=>{

    res.json({received:req.body})
})

app.listen(PORT, ()=> {
    console.log(`server is running at Port: ${PORT}`)
})