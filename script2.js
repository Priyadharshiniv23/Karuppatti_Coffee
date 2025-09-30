function validateForm() {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const mob = document.getElementById("mobileno").value.trim();
  const loc = document.getElementById("location").value.trim();
  const mess = document.getElementById("message").value.trim();

  const nameErr = document.getElementById("name-error");
  const emailErr = document.getElementById("email-error");
  const mobErr = document.getElementById("mobileno-error");
  const locErr = document.getElementById("location-error");
  const messErr = document.getElementById("message-error");

  nameErr.textContent = "";
  emailErr.textContent = "";
  mobErr.textContent = "";
  locErr.textContent = "";
  messErr.textContent ="";

  let isValid = true;

  if (name === "" || /\d/.test(name)) {
    nameErr.textContent = "Please enter a name properly";
    isValid = false;
  }

  if (email === "" || !email == "@" || !email == ".") {
    emailErr.textContent = "Please enter valid email address";
    isValid = false;
  }

  if (mob === "" || !/^\d{10}$/.test(mobileno)) {
    mobErr.textContent = "Please enter valid mobile number";
    isValid = false;
  }

  if (loc === "") {
    locErr.textContent = "Please enter your location";
    isValid = false;
  }

  if (mess === "") {
    messErr.textContent = "Please enter your query";
    isValid = false;
  }


  if (isValid) {
    alert("Submit Successfully");
    return true;
  } else {
    return false;
  }
}
