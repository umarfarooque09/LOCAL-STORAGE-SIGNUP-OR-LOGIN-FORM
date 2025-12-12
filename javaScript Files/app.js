var userObjects = [];

function signUp(event) {
  event.preventDefault();
  var email = document.getElementById("email").value.trim();
  var password = document.getElementById("password").value.trim();
  if (email == "" || password == "") {
    Toastify({
      text: "Plz Fill All Details",
      duration: 3000,
      close: true,
      gravity: "top",
      position: "center",
      stopOnFocus: true,
      style: {
        background: "red",
      },
    }).showToast();
  } else {
    var exitUser = false;
    for (var i = 0; i < userObjects.length; i++) {
      if (userObjects[i].email == email) {
        exitUser = true;
        break;
      }
    }
    if (exitUser == true) {
      Toastify({
        text: "Email Already Registered",
        duration: 3000,
        close: true,
        gravity: "top",
        position: "center",
        stopOnFocus: true,
        style: {
          background: " red",
        },
      }).showToast();
    } else {
      userObjects.push({
        email,
        password
      });

      Toastify({
        text: "Register Successfully",
        duration: 1000,
        close: true,
        gravity: "top",
        position: "center",
        stopOnFocus: true,
        style: {
          background: "green",
        },
      }).showToast();


      localStorage.setItem("UsersObject", JSON.stringify(userObjects));
      setTimeout(() => {
        window.location.href = "../index.html";
      }, 1500);

    }
  }
}

function login(event) {
  event.preventDefault();

  var email = document.getElementById("emailLogin").value.trim();
  var password = document.getElementById("passwordLogin").value.trim();

  if (email == "" || password == "") {
    Toastify({
      text: "Plz Fill All Details",
      duration: 3000,
      close: true,
      gravity: "top",
      position: "center",
      stopOnFocus: true,
      style: {
        background: "red",
      },
    }).showToast();
    return;
  }

  getData(); // Make sure updated data is loaded

  var exitUser = false;
  var selectedIndex;

  for (var i = 0; i < userObjects.length; i++) {
    if (userObjects[i].email == email) {
      exitUser = true;
      selectedIndex = i;
      break;
    }
  }

  if (exitUser == true) {
    if (userObjects[selectedIndex].password == password) {

      Toastify({
        text: "Login Successfully",
        duration: 1000,
        close: true,
        gravity: "top",
        position: "center",
        stopOnFocus: true,
        style: {
          background: "green",
        },
      }).showToast();


      localStorage.setItem("USERLOGIN", "true");
      localStorage.setItem("USEREMAIL", userObjects[selectedIndex].email)
      setTimeout(() => {
        window.location.href = "./Dashboard/dashboard.html";
      }, 1500);

    } else {
      Toastify({
        text: "Invalid Password",
        duration: 3000,
        close: true,
        gravity: "top",
        position: "center",
        stopOnFocus: true,
        style: {
          background: "red",
        },
      }).showToast();
    }
  } else {
    Toastify({
      text: "User Not Registered",
      duration: 3000,
      close: true,
      gravity: "top",
      position: "center",
      stopOnFocus: true,
      style: {
        background: "red",
      },
    }).showToast();
  }
}


function getData() {
  var users = localStorage.getItem("UsersObject"); //get user objects
  var userLogin = localStorage.getItem("USERLOGIN");

  if (users == null) {
    userObjects = [];
  } else {
    userObjects = JSON.parse(users);
  }
  if (userLogin == "true") {
    window.location.href = "./Dashboard/dashboard.html";
  }
}

getData();