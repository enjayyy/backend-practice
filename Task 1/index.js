const express = require('express')
const app = express()

const PORT =5000

app.listen(PORT, ()=>
    console.log(`server is running on port: ${PORT}`)
)

app.get('/', (req,res)=>{
    res.send('Hello from backend')
    res.status(200)

})

//expect 200 OK and Hello from backend body.