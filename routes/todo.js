
const { todoModel } = require("../db");
const {authMiddleware}=require("../middleware/user")
const {Router}=require("express")
const todoRouter=Router()



todoRouter.post("/create",authMiddleware,async function(req,res){
  const {title,description}=req.body;


  try{
    await todoModel.create({
      title:title,
      description:description,
      userId:req.userId
      
    })
    res.json({messgae:"todo created successfully"})
  }catch(err){
    console.log(err)
    res.status(500).json({message:"error in creating a todo"})
  }
})




todoRouter.get("/list",authMiddleware,async function(req,res){


  try{
    const todos=await todoModel.find({
    userId:req.userId
  })
  res.json({
    todos:todos
  })
  }catch(err){
    console.log(err);
    res.status(500).json({
      message:"unable to grab all  todos"
    })
  }
  
})




todoRouter.put("/update/:id",authMiddleware,async function(req,res){
  const todoId=req.params.id;
  const{title,description,complete}=req.body;
  try{
    const todo=await todoModel.findOne({
      _id:todoId,
      userId:req.userId
    })
    if(!todo){
      return res.status(404).json({
        message:"todo not found"
      })
    }
    if(title!=undefined) todo.title=title;
    if(description!=undefined) todo.description=description;
    if(complete!=undefined) todo.complete=complete;
    await todo.save();
    res.json({
      message:"your todo was updated"
    })

  }catch(err){
    console.log(err);
    res.status(500).json({
      message:"unable to update the todo"
    })
  }

})



todoRouter.put("/complete/:id",authMiddleware,async function(req,res){
  const todoId=req.params.id;
  try{
    const todo=await todoModel.findOne({
      userId:req.userId,
      _id:todoId
    })
    if(!todo){
      return res.status(404).json({
        message:"todo not found "
      })
    }
    todo.complete=true;
    await todo.save();
    res.json({
      message:"todo has been marked as complete"
    })
  }catch(err){
    console.log(err);
    res.status(500).json({
      message:"unable to mark todo as completed"
    })
  }
})



todoRouter.delete("/delete/:id",authMiddleware,async function(req,res){
  const todoId=req.params.id;
  try{
    const deletedTodo=await todoModel.findOneAndDelete({
      _id: todoId,
      userId: req.userId
    })
    if (!deletedTodo) {
      return res.status(404).json({
        message: "todo not found"
      });
    }

    res.json({
      message: "todo deleted successfully"
    });
  }catch (err) {
    console.log(err);
    res.status(500).json({
      message: "unable to delete the todo"
    });
  }
})



module.exports={
  todoRouter:todoRouter
}