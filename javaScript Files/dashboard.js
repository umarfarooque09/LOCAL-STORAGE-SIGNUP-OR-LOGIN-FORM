function logOut () {
  localStorage.setItem("USERLOGIN", "false");
  window.location.href = "../index.html";
}


function reDirect () {
  var loginStatus = localStorage.getItem("USERLOGIN");

  if (loginStatus == "false") {  
    window.location.href = "../index.html";
  }
}

function submitBTN (event) {
event.preventDefault()


  var email = document.getElementById("email").value.trim();
  var name = document.getElementById("name").value.trim();
var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if (name == "" && email == "") {
  Toastify({
    text: "Plz Enter Data ",
  duration: 3000,
  newWindow: true,
  close: true,
  gravity: "top", 
  position: "center", 
  stopOnFocus: true, 
  style: {
   background: "red",
  },
  onClick: function(){} 
}).showToast();
}

else if(name == ""){
  Toastify({
    text: "Plz Enter Name",
  duration: 3000,
  newWindow: true,
  close: true,
  gravity: "top",
  position: "center", 
  stopOnFocus: true, 
  style: {
   background: "red",
  },
  onClick: function(){} 
}).showToast();


}

  else if(email == ""){

  Toastify({
  text: "Plz Enter Email",
  duration: 3000,
  newWindow: true,
  close: true,
  gravity: "top", 
  position: "center",
  stopOnFocus: true, 
  style: {
    background: "red",
  },
  onClick: function(){} 
}).showToast();

}

else if (!emailPattern.test(email)){
 Toastify({
  text: "Plz Enter Correct Email",
  duration: 3000,
  newWindow: true,
  close: true,
  gravity: "top", 
  position: "center", 
  stopOnFocus: true, 
  style: {
   background: " red",
  },
  onClick: function(){} 
}).showToast();

 }


 else{
   Toastify({
  text: "Message Sent Successfully",
  duration: 3000,
  newWindow: true,
  close: true,
  gravity: "top", 
  position: "center", 
  stopOnFocus: true, 
  style: {
    background: "green",
  },
  onClick: function(){} 
}).showToast();
 }
}


submitBTN()