const express= require('express')
const app= express()
const posts = [
{
    username :"Zerea" ,
    Title:"MAN UNITED"
}, 
{
    username :"Abule",
    Title:"Football"
}
]

app.get('/posts', (req,res) => {
res.json(posts)

})
app.listen(3000)

