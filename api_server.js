import express from "express"
const app = express()
const port = 4000
app.use(express.urlencoded({ extended: true }))
app.use(express.json())





const posts = [{
    id: 1,
    heading: "Why Learning APIs Changes Everything",
    time: "2026-01-25 14:32",
    description:
        "APIs allow different systems to talk to each other, which means your frontend no longer depends on one single server. Once you learn to consume APIs, you can build mobile apps, web apps, CLI tools, or even integrate with other platforms without rewriting your backend. This separation makes your code cleaner, more scalable, and easier to maintain.",
    Author: "person1"
},
{
    id: 2,
    heading: "How I Improved My JavaScript in 30 Days",
    time: "2026-01-25 09:10",
    description:
        "Instead of watching tutorials endlessly, I started building small projects every day. I explored arrays, objects, higher-order functions, and asynchronous code step by step. The biggest improvement came when I built projects that actually solved a problem instead of following tutorials blindly.",
    Author: "person2"
},
{
    id: 3,
    heading: "The Truth About Being a Full-Stack Developer",
    time: "2026-01-24 20:47",
    description:
        "Full-stack isn't about knowing everything — it’s about understanding how the pieces connect. Frontend talks to backend, backend talks to the database, and the system works as a whole. Modern developers rely heavily on APIs, cloud hosting, and automation tools to build scalable applications without writing every part from scratch.",
    Author: "person3"
},
{
    id: 4,
    heading: "Why Backend Developers Still Matter in an AI World",
    time: "2026-01-23 18:22",
    description:
        "Even though AI automates a lot, backend logic, data modelling, authentication, API security, and performance optimisations require structured thinking. AI can help write code, but designing systems, maintaining data integrity, and debugging real-world issues still needs solid backend understanding.",
    Author: "person4"
},
{
    id: 5,
    heading: "My Journey Learning CSS After HTML",
    time: "2026-01-22 11:55",
    description:
        "CSS felt overwhelming at first, but once I understood box-model, flexbox, and layouts, everything became smoother. I started styling my pages with simple components and later moved to animations and responsive design. Taking it step by step and practicing on small UI components helped me improve way faster.",
    Author: "person5"
}];
let maxid = Math.max(...posts.map(p => p.id))

app.get("/posts", (req, res) => {


    res.json(posts)

})
app.post("/submit", (req, res) => {
    console.log(req.body)
    let newpost = {
        id: ++maxid,
        heading: req.body.heading,
        time: new Date().toISOString().slice(0, 16).replace('T', ' '),
        description: req.body.description,
        Author: req.body.author
    }
    posts.push(newpost)
    res.json(newpost)
})
app.get("/edit/:id", (req, res) => {
    const id = parseInt(req.params.id)
    const index = posts.findIndex(post => post.id === id)
    res.json(posts[index])

})
app.patch("/editsubmit/:id", (req, res) => {
    const id = parseInt(req.params.id)
    const post = posts.find(poster => poster.id === id)

    let replacedpost = {
        id: post.id,
        heading: req.body.heading || post.heading,
        description: req.body.description || post.description,
        Author: req.body.author || post.Author,
        time: post.time
    }
    const index = posts.findIndex(poster => poster.id === id)
    posts[index] = replacedpost
    res.json(replacedpost)




})
app.delete("/delete/:id", (req, res) => {
    const id = parseInt(req.params.id)
    const postindex = posts.findIndex(post => post.id === id)

    if (postindex === -1) {
        return res.status(404).json({ error: "Post not found" })
    }

    posts.splice(postindex, 1)
    res.status(200).json("message deleted successfully")


})


app.listen(port, () => {
    console.log("server up and running at port: " + port)
})
