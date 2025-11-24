const express = require("express")
const app = express()
 const {v4 : uuidv4} = require("uuid")

const methodOverride = require("method-override")

const port = process.env.PORT || 8080

const path = require("path")

app.set("views",path.join(__dirname,"views"))

app.use(express.urlencoded({extended:true}))
app.use(express.json())

app.use(express.static(path.join(__dirname,"public")))


app.use(methodOverride("_method"))
app.set("view engine","ejs")

let listItems = [

    {
        id:uuidv4(),
        imageUrl: `https://api.dicebear.com/7.x/avataaars/png?seed=${uuidv4()}`,

        username: "yahiya",
        content:"hey i know iam khamzat"
    },
    {
        id:uuidv4(),
       imageUrl: `https://api.dicebear.com/7.x/avataaars/png?seed=${uuidv4()}`,

        username: "dannish",
        content:"hey i know iam short"
    },
    {
        id:uuidv4(),
        imageUrl: `https://api.dicebear.com/7.x/avataaars/png?seed=${uuidv4()}`,

        username: "shahidd",
        content:"i know iam gian"
    },

]



 app.get("/" ,(req,res) => {
    res.redirect("/posts")
 })

app.get("/posts",(req,res) => {
    res.render("index",{listItems})
})


app.post("/posts", (req,res) => {
    let {username,content} = req.body
    let id = uuidv4()
    let imageUrl = `https://api.dicebear.com/7.x/avataaars/png?seed=${uuidv4()}`
    listItems.push({id,imageUrl,
        username,
        content
    })
    res.redirect("/posts")
})


app.get("/posts/new",(req,res) => {
    res.render("new.ejs")
})

app.get("/posts/:id", (req,res) => {
    let {id} = req.params
    let post = listItems.find((p) => p.id === id)
    res.render("show.ejs",{post})
})



app.get("/posts/:id/edit", (req,res) => {
    let {id} = req.params
    let post = listItems.find((p) => p.id === id)
    res.render("edit.ejs",{post})

})


app.patch("/posts/:id/edit", (req,res) => {
    let {id} = req.params
    let newContent = req.body.content
    let post = listItems.find((p) => p.id === id)
    post.content = newContent
    res.redirect("/posts")
})

app.delete("/posts/:id", (req,res) => {
    let {id} = req.params
     listItems = listItems.filter((p) => p.id !== id)
     res.redirect("/posts")
})

app.listen(port, () => {
    console.log("port working properly")
})

