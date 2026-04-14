let generatedOTP = "";
let tempUser = "";
let otpTime = 0;
let timerInterval;

/* MODE */
function toggleMode(){
  document.body.classList.toggle("light");
}

/* SIGNUP */
function signup(){
  let u = document.getElementById("user").value;
  let p = document.getElementById("pass").value;

  if(!u || !p) return show("Fill all fields ❌","red");

  localStorage.setItem(u, p);
  show("Account created ✅","green");
}

/* LOGIN */
function login(){
  let u = document.getElementById("user").value;
  let p = document.getElementById("pass").value;

  if(localStorage.getItem(u) === p){
    tempUser = u;
    show("Login success ✔ Send OTP","lightgreen");
  }else{
    show("Invalid login ❌","red");
  }
}

/* SEND OTP */
function sendOTP(){

  if(!tempUser){
    show("Login first ❌","red");
    return;
  }

  generatedOTP = Math.floor(100000 + Math.random()*900000);
  otpTime = 60;

  alert("Your OTP: " + generatedOTP);

  clearInterval(timerInterval);

  timerInterval = setInterval(()=>{
    otpTime--;
    document.getElementById("timer").innerText = "OTP: " + otpTime;

    if(otpTime <= 0){
      clearInterval(timerInterval);
      generatedOTP = "";
      document.getElementById("timer").innerText = "OTP EXPIRED";
    }
  },1000);

  show("OTP sent ✔ Valid 60 seconds","yellow");
}

/* VERIFY OTP */
function verifyOTP(){
  let otp = document.getElementById("otpInput").value;

  if(!generatedOTP){
    return show("OTP expired ❌","red");
  }

  if(otp == generatedOTP){
    show("ACCESS GRANTED 🎉","lightgreen");
    clearInterval(timerInterval);
  }else{
    show("Wrong OTP ❌","red");
  }
}

/* MESSAGE */
function show(t,c){
  let msg = document.getElementById("msg");
  msg.style.color = c;
  msg.innerText = t;
}