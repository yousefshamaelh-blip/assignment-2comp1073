
//Slice House - Pizza Order Form
 

// Stores the order details and can describe itself.

class Pizza {
  constructor(customerName, customerPhone, size, crust, toppings, sauce, quantity, delivery) {
    this.customerName = customerName;
    this.customerPhone = customerPhone;
    this.size = size;
    this.crust = crust;
    this.toppings = toppings; // array of strings
    this.sauce = sauce;
    this.quantity = quantity;
    this.delivery = delivery;
  }
 
  // Builds and returns a description of the order as a string.
  describeOrder() {
    var toppingList = this.toppings.join(", ");
 
    var description = "Thanks, " + this.customerName + "! Here's your order:\n";
    description += this.quantity + " x " + this.size + " pizza on " + this.crust + " crust\n";
    description += "Toppings: " + toppingList + "\n";
    description += "Sauce: " + this.sauce + "\n";
    description += this.delivery + " - we'll text " + this.customerPhone + " when it's ready!";
 
    return description;
  }
}
 
// Displays my info
function displayStudentInfo() {
  var studentId = "200635063";   
  var studentName = "Yousef Al-Shamaelh";    
 
  var studentInfoEl = document.getElementById("student-info");
  studentInfoEl.textContent = "Student: " + studentName + " | ID: " + studentId;
}
 

// Checks each required field and shows an error message
// if something is missing. Returns true if all is good.
function validateForm(form) {
  var isValid = true;
 
  // Customer name
  if (form.customerName.value.trim().length < 2) {
    document.getElementById("err-customer-name").textContent = "Please enter your name.";
    isValid = false;
  } else {
    document.getElementById("err-customer-name").textContent = "";
  }
 
  // Phone number (must be 10 digits)
  var phonePattern = /^\d{10}$/;
  if (!phonePattern.test(form.customerPhone.value.trim())) {
    document.getElementById("err-customer-phone").textContent = "Enter a valid 10-digit phone number.";
    isValid = false;
  } else {
    document.getElementById("err-customer-phone").textContent = "";
  }
 
  // Size
  if (form.size.value === "") {
    document.getElementById("err-size").textContent = "Please choose a size.";
    isValid = false;
  } else {
    document.getElementById("err-size").textContent = "";
  }
 
  // Crust
  if (form.crust.value === "") {
    document.getElementById("err-crust").textContent = "Please choose a crust.";
    isValid = false;
  } else {
    document.getElementById("err-crust").textContent = "";
  }
 
  // Toppings - at least one checkbox must be checked
  var toppingBoxes = document.getElementsByName("toppings");
  var toppingChecked = false;
  for (var i = 0; i < toppingBoxes.length; i++) {
    if (toppingBoxes[i].checked) {
      toppingChecked = true;
    }
  }
  if (!toppingChecked) {
    document.getElementById("err-toppings").textContent = "Please select at least one topping.";
    isValid = false;
  } else {
    document.getElementById("err-toppings").textContent = "";
  }
 
  // Sauce
  if (form.sauce.value === "") {
    document.getElementById("err-sauce").textContent = "Please choose a sauce.";
    isValid = false;
  } else {
    document.getElementById("err-sauce").textContent = "";
  }
 
  // Quantity (between 1 and 10)
  var quantity = Number(form.quantity.value);
  if (quantity < 1 || quantity > 10) {
    document.getElementById("err-quantity").textContent = "Enter a quantity between 1 and 10.";
    isValid = false;
  } else {
    document.getElementById("err-quantity").textContent = "";
  }
 
  return isValid;
}



// Captures the form values, validates them, then builds
// a Pizza object and displays its description.

function setupFormSubmission() {
  var form = document.getElementById("pizza-form");
  var outputSection = document.getElementById("order-output");
  var summaryEl = document.getElementById("order-summary");
 
  form.addEventListener("submit", function (event) {
    event.preventDefault(); // stop the page from reloading
 
    if (!validateForm(form)) {
      outputSection.classList.add("hidden");
      return;
    }
 
    // Capture form values
    var customerName = form.customerName.value.trim();
    var customerPhone = form.customerPhone.value.trim();
    var size = form.size.value;
    var crust = form.crust.value;
    var sauce = form.sauce.value;
    var quantity = Number(form.quantity.value);
    var delivery = form.delivery.value;
 
    // Collect checked toppings into an array
    var toppingBoxes = document.getElementsByName("toppings");
    var toppings = [];
    for (var i = 0; i < toppingBoxes.length; i++) {
      if (toppingBoxes[i].checked) {
        toppings.push(toppingBoxes[i].value);
      }
    }
 
    // Create a new Pizza object from the captured values
    var order = new Pizza(customerName, customerPhone, size, crust, toppings, sauce, quantity, delivery);
 
    // Display the order by calling the object's own method
    summaryEl.textContent = order.describeOrder();
    outputSection.classList.remove("hidden");
  });
}
 
document.addEventListener("DOMContentLoaded", function () {
  displayStudentInfo();
  setupFormSubmission();
});
 