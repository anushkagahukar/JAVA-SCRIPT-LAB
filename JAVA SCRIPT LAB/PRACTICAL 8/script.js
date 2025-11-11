function validateName() {
  const name = document.getElementById("name").value;
  const nameError = document.getElementById("nameError");
  const regex = /^[A-Za-z\s]+$/;

  if (name === "") {
    nameError.textContent = "Name is required.";
    return false;
  } else if (!regex.test(name)) {
    nameError.textContent = "Only letters are allowed.";
    return false;
  } else {
    nameError.textContent = "";
    return true;
  }
}

function validateEmail() {
  const email = document.getElementById("email").value;
  const emailError = document.getElementById("emailError");
  const regex = /^[\\w-\\.]+@([\\w-]+\\.)+[\\w-]{2,4}$/;

  if (email === "") {
    emailError.textContent = "Email is required.";
    return false;
  } else if (!regex.test(email)) {
    emailError.textContent = "Invalid email format.";
    return false;
  } else {
    emailError.textContent = "";
    return true;
  }
}

function validatePhone() {
  const phone = document.getElementById("phone").value;
  const phoneError = document.getElementById("phoneError");
  const regex = /^[0-9]{10}$/;

  if (phone === "") {
    phoneError.textContent = "Phone number is required.";
    return false;
  } else if (!regex.test(phone)) {
    phoneError.textContent = "Enter a valid 10-digit phone number.";
    return false;
  } else {
    phoneError.textContent = "";
    return true;
  }
}

function validateAge() {
  const age = document.getElementById("age").value;
  const ageError = document.getElementById("ageError");

  if (age === "") {
    ageError.textContent = "Age is required.";
    return false;
  } else if (age < 16 || age > 60) {
    ageError.textContent = "Age must be between 16 and 60.";
    return false;
  } else {
    ageError.textContent = "";
    return true;
  }
}

function validateDOB() {
  const dob = document.getElementById("dob").value;
  const dobError = document.getElementById("dobError");

  if (dob === "") {
    dobError.textContent = "Date of birth is required.";
    return false;
  } else {
    dobError.textContent = "";
    return true;
  }
}

function validateWeight() {
  const weight = document.getElementById("weight").value;
  const weightError = document.getElementById("weightError");

  if (weight === "") {
    weightError.textContent = "Weight is required.";
    return false;
  } else if (weight < 30 || weight > 200) {
    weightError.textContent = "Enter a valid weight between 30 and 200 kg.";
    return false;
  } else {
    weightError.textContent = "";
    return true;
  }
}

function validateAddress() {
  const address = document.getElementById("address").value;
  const addressError = document.getElementById("addressError");

  if (address === "") {
    addressError.textContent = "Address is required.";
    return false;
  } else {
    addressError.textContent = "";
    return true;
  }
}

function validateHealth() {
  const health = document.getElementById("health").value;
  const healthError = document.getElementById("healthError");

  if (health.length > 100) {
    healthError.textContent = "Health issue description too long.";
    return false;
  } else {
    healthError.textContent = "";
    return true;
  }
}

function validateGender() {
  const gender = document.getElementById("gender").value;
  const genderError = document.getElementById("genderError");

  if (gender === "") {
    genderError.textContent = "Please select gender.";
    return false;
  } else {
    genderError.textContent = "";
    return true;
  }
}

function validatePlan() {
  const plan = document.getElementById("plan").value;
  const planError = document.getElementById("planError");

  if (plan === "") {
    planError.textContent = "Please select a plan.";
    return false;
  } else {
    planError.textContent = "";
    return true;
  }
}

function validateForm() {
  const nameValid = validateName();
  const emailValid = validateEmail();
  const phoneValid = validatePhone();
  const ageValid = validateAge();
  const dobValid = validateDOB();
  const weightValid = validateWeight();
  const addressValid = validateAddress();
  const healthValid = validateHealth();
  const genderValid = validateGender();
  const planValid = validatePlan();

  if (nameValid && emailValid && phoneValid && ageValid && dobValid && weightValid && addressValid && healthValid && genderValid && planValid) {
    alert("🎉 Form Submitted Successfully!");
    return true;
  } else {
    alert("⚠ Please correct all errors before submitting.");
    return false;
  }
}
