import express from 'express';



const app =express();
const PORT= 5003;
app.use(express.static("index.html"));


// Middleware to parse JSON
app.use(express.json());

app.get("/profile", async (req, res) => {
    try {
        const externalRes= await fetch("https://catfact.ninja/fact");
        const factData= await externalRes.json();

        res.json({
            name:"Hello Enjay",
            bio: "I love cats. Here's something interesting about them to carry with you today",
            catFact: factData.fact
        })
    } catch (error) {
        res.status(502).json({
            name: "Hello Enjay",
            bio: "I love cats. Here's something interesting about them to carry with you today",

             catFact: "Error fetching cat fact" });
    }




});



app.listen(PORT,()=>{
    console.log(`Server is running at Port: ${PORT}`)
})

