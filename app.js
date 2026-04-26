import express from "express"
import  dotenv  from "dotenv"
dotenv.config()
const app = express()
const port =  process.env.PORT || 3000;
app.use(express.json())


app.listen(port, ()=>{
  console.log(`Server is running on port ${port}`);
})




let todos = [
  {id:1, task:"Learn Node.js", completed:false},
  {id:2, task:"Build CRUD API", completed:false},
  {id:3, task:"Upload changes to github", completed:true},
  {id:3, task:"tasks", completed:true},
  {id:3, task:"code", completed:true},
  {id:3, task:"read", completed:true},
  {id:4, task:"Fix Bugs", completed:true},
]
app.get("/todo/active", (req,res)=>{
  const completed = todos.completed
  const item = todos.filter(item=> item.completed === !completed)
  console.log(item);
  res.status(200).json(item)
})

app.get("/todo/unactive", (req,res)=>{
  const item = todos.filter(item=> item.completed === false)
  console.log(item);
  res.status(200).json(item)
})

app.get("/todos/:id",(req,res)=>{
const id = req.params.id
const itemId = parseInt(id)
if(typeof itemId !== "number") return
console.log(id,'id');
  const item = todos.find(item=> item.id === itemId)
  console.log(item,'item');
  if(!item) return res.status(404).json({message:"todo Not Found"})

  res.status(200).json(item)
})

app.post("/todos",(req,res)=>{
  const NewTodos = {id: todos.length + 1, ...req.body};
  const {task, completed} = req.body
  console.log(task,completed);
  try {
    if(!task || typeof completed !== "boolean"){
    res.status(403).json({message:"All fields are Required"})
    }else{
 todos.push(NewTodos)
  console.log("hi",todos);
  res.status(201).json(NewTodos)
    }
    
  } catch (error) {
    console.log(error);
  }
 
})



app.patch("/todos/:id",(req,res)=>{
  console.log(req.params.id);
  const todo = todos.find((item)=> item.id === parseInt(req.params.id))
  if(!todo) return res.status(404).json({message:"Todo not found"})
   Object.assign(todo, req.body);
  res.status(200).json(todo)  
})