import express from "express"
const app = express()
import axios from "axios"
app.use(express.static("public"))
app.set("view engine", "ejs")
app.use(express.urlencoded({ extended: true }))
const port = 3000;
const api_url = "http://localhost:4000"

app.get("/", async (req, res) => {
    const response = await axios.get(`${api_url}/posts`)//automatically axios converts json to js object 
    console.log(response.data)
    res.render("index", {
        posts: response.data
    })

})
app.get("/newpost", (req, res) => {
    res.render("newpost", {
        heading: "",
        description: "",
        author: "",
        id: null
    })


})
app.post("/submitpost", async (req, res) => {
    console.log(req.body)
    const response = await axios.post(`${api_url}/submit`, req.body)


    res.redirect("/")


})

app.get("/editpost/:id", async (req, res) => {
    const id = req.params.id
    const response = await axios.get(`${api_url}/edit/${id}`)
    console.log(response.data)
    res.render("newpost", {
        heading: response.data.heading,
        description: response.data.description,
        author: response.data.Author,
        id: response.data.id
    })
})
app.post("/editpost/:id", async (req, res) => {
    const id = req.params.id
    const response = await axios.patch(`${api_url}/editsubmit/${id}`, req.body)
    res.redirect("/")

})
app.get("/deletepost/:id", async (req, res) => {
    const id = parseInt(req.params.id)
    const response = await axios.delete(`${api_url}/delete/${id}`)
    console.log(response)
    res.redirect("/")
})





app.listen(port, () => {
    console.log("server up and running at port: " + port)
})