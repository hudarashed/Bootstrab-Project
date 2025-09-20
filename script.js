 
 $(document).ready(function() {

$("#signupForm").on("submit", function(e) {
  e.preventDefault(); 
  $(".form-control").removeClass("is-invalid is-valid"); 
  
  let isValid = true;
  const email = $("#email").val().trim();
  const password = $("#password").val();
  const gmailPattern = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
  // Email validation
  if(!gmailPattern.test(email)) {
    $("#email").addClass("is-invalid");
    isValid = false;
  } else {
    $("#email").addClass("is-valid");
  }

  // Password validation
  if(password.length < 6) {
    $("#password").addClass("is-invalid");
    isValid = false;
  } else {
    $("#password").addClass("is-valid");
  }

  
  if(isValid){
    const user = {
      email: email,
      password: password
    };
    
    localStorage.setItem("user", JSON.stringify(user));

  
    setTimeout(() => { 
      window.location.href = "index.html"; 
    }, 1000);
    $("#signupForm")[0].reset();
  }
});


$("#loginForm").on("submit", function(e){
  e.preventDefault();

  let email = $("#loginEmail").val().trim();
  const storedUser = JSON.parse(localStorage.getItem("user"));
   $("#loginEmail").removeClass("is-invalid is-valid");

  if( storedUser && storedUser.email === email){
   $("#loginEmail").addClass("is-valid");
   setTimeout(() => { window.location.href = "index.html"; }, 1000);
    

  } else {
    $("#loginEmail").addClass("is-invalid");
    
  }

});

});
