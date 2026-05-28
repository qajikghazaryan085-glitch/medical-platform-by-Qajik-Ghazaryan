import { initializeApp }

from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {

getAuth,
createUserWithEmailAndPassword,
signInWithEmailAndPassword,
signOut,
onAuthStateChanged,
updateProfile

}

from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

// FIREBASE CONFIG
const firebaseConfig = {

apiKey: "AIzaSyAlAr6PmHCoUC1lp9Ci3FDnVn6gG0e3AVQ",

authDomain: "medical-platform-9788b.firebaseapp.com",

projectId: "medical-platform-9788b",

storageBucket: "medical-platform-9788b.appspot.com",

messagingSenderId: "951837619312",

appId: "1:951837619312:web:1ec722f418c6a3e6cfb0b5"

};

// INITIALIZE
const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

// LOGIN
window.login = function () {

const email =
document.getElementById("email").value;

const password =
document.getElementById("password").value;

signInWithEmailAndPassword(auth, email, password)

.then(() => {

window.location.href = "profile.html";

})

.catch((error) => {

alert(error.message);

});

};

// REGISTER
window.register = function () {

const email =
document.getElementById("email").value;

const password =
document.getElementById("password").value;

createUserWithEmailAndPassword(auth, email, password)

.then((userCredential) => {

return updateProfile(userCredential.user, {

displayName: email.split("@")[0]

});

})

.then(() => {

window.location.href = "profile.html";

})

.catch((error) => {

alert(error.message);

});

};

// LOGOUT
window.logout = function () {

signOut(auth)

.then(() => {

window.location.href = "login.html";

});

};

// AUTH CHECK
onAuthStateChanged(auth, (user) => {

const loginBtn =
document.getElementById("loginBtn");

const registerBtn =
document.getElementById("registerBtn");

const logoutBtn =
document.getElementById("logoutBtn");

if(user){

if(loginBtn)
loginBtn.style.display = "none";

if(registerBtn)
registerBtn.style.display = "none";

if(logoutBtn)
logoutBtn.style.display = "block";

}else{

if(loginBtn)
loginBtn.style.display = "block";

if(registerBtn)
registerBtn.style.display = "block";

if(logoutBtn)
logoutBtn.style.display = "none";

}

});