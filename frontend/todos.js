url="http://localhost:3001"
window.onload=function(){
  loadTodos()
}


function logout(){
  localStorage.removeItem("token");
  alert("you are logged out")
  window.location.href="index.html"
}



async function createTodo(){
  const title = document.getElementById("title").value;
  const description = document.getElementById("description").value;
  const token=localStorage.getItem("token");
  if(!token){
    alert("you arent logged in")
    return;
  }
  try{
    await axios.post(url+"/todo/create",{
      title,
      description
    },{headers:{token:token}})
    alert("todo created succesfully")
    loadTodos()

  }catch(err){
    console.log(err);
    alert("unable to create todo!")
  }

}



async function loadTodos(){
  const token=localStorage.getItem("token")
  if (!token) {
    alert("you arent logged in");
    window.location.href = "signin.html";
    return;
  }
  try{
    const res=await axios.get(url+"/todo/list",{
      headers:{token:token}
    })
    const todos=res.data.todos
    const container = document.getElementById("user_todos");
    container.innerHTML = "";
    for(let i=0;i<todos.length;i++){
      const t = todos[i];

      container.innerHTML +=
        "<div>" +
          "<h3>" + t.title + "</h3>" +
          "<p>" + t.description + "</p>" +
          "<p>Status: " + (t.complete ? "Completed" : "Pending") + "</p>" +

          "<button onclick='markComplete(\"" + t._id + "\")'>Mark Complete</button>" +
          "<button onclick='deleteTodo(\"" + t._id + "\")'>Delete</button>" +
          "<button onclick='showUpdateBox(\"" + t._id + "\", \"" + t.title + "\", \"" + t.description + "\")'>Update</button>" +
          "<hr>" +
        "</div>";
    }


  }catch(err){
    console.log(err);
    alert("unable to load todos")
  }

}





async function markComplete(todoId){
  const token = localStorage.getItem("token");

  try {
    await axios.put(url+"/todo/complete/"+todoId, {}, {
      headers: { token: token }
    });

    alert("todo marked complete");
    loadTodos();

  } catch(err) {
    console.log(err);
    alert("unable to complete todo");
  }
}


async function deleteTodo(todoId) {
  const token = localStorage.getItem("token");

  try {
    await axios.delete(url+"/todo/delete/"+todoId, {
      headers: { token: token }
    });

    alert("todo deleted");
    loadTodos();

  } catch(err) {
    console.log(err);
    alert("failed to delete todo");
  }
}


function showUpdateBox(id, oldTitle, oldDesc) {
  const newTitle = prompt("enter new title", oldTitle);
  const newDesc = prompt("enter new description", oldDesc);

  if (newTitle === null || newDesc === null) {
    return;
  }

  updateTodo(id, newTitle, newDesc);
}




async function updateTodo(todoId, title, description) {
  const token = localStorage.getItem("token");

  try {
    await axios.put(url+"/todo/update/"+todoId, {
      title,
      description
    }, {
      headers: { token: token }
    });

    alert("todo updated");
    loadTodos();

  } catch(err) {
    console.log(err);
    alert("unable to update todo");
  }
}
