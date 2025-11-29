const url = "http://localhost:3001";



async function signup(){
  const email=document.getElementById("email_signup").value;
  const password=document.getElementById("password_signup").value;
  try{
    const res=await axios.post(url+"/auth/signup",{
      email,password
    })
    alert("you are signed up!!")
    window.location.href = "signin.html";
  }catch(err){
    console.log(err)
    alert("signup failed ")
  }
}



async function signin(){
  const email=document.getElementById("email_signin").value;
  const password=document.getElementById("password_signin").value;
  try{
    const res=await axios.post(url+"/auth/signin",{
      email,password
    })
    localStorage.setItem("token",res.data.token);
    alert("you are now signed in")
    window.location.href="todos.html"
  }catch(err){
    console.log(err)
    alert("signin failed")
  }
}