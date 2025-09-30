function validateForm() {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const mob = document.getElementById("mobileno").value.trim();
  const city = document.getElementById("city").value.trim();

  const nameErr = document.getElementById("name-error");
  const emailErr = document.getElementById("email-error");
  const mobErr = document.getElementById("mobileno-error");
  const cityErr = document.getElementById("city-error");

  nameErr.textContent = "";
  emailErr.textContent = "";
  mobErr.textContent = "";
  cityErr.textContent = "";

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

  if (city === "") {
    cityErr.textContent = "Please enter your city";
    isValid = false;
  }

  if (isValid) {
    alert("Submit Successfully");
    return true;
  } else {
    return false;
  }
}
