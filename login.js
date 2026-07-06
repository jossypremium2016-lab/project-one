
import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: "AIzaSyDW4o10oEu3NESXRU8RxLxyzGr8cdiFPWA",
  authDomain: "oraimoclone.firebaseapp.com",
  projectId: "oraimoclone",
  storageBucket: "oraimoclone.firebasestorage.app",
  messagingSenderId: "484057941247",
  appId: "1:484057941247:web:26617165d6ac30ff4838ca"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
document.addEventListener("DOMContentLoaded", () => {
    const loginForm = document.getElementById("loginForm");
    loginForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const mail = document.getElementById("email").value;
        const pass = document.getElementById("password").value;
        // console.log("Form submission intercepted successfully!");
        // console.log("Email entered:", email);
        // console.log("Password entered:", password);

        if (mail === "" || pass === "") {
            toast('Empty input!', '#000', '#f00')
            return;
        }
        const userObj = {mail,pass}
        const found = userDetails.find(user=>user.mail === mail || user.pass === pass )
        // console.log(found);
        if (found) {
            toast('user details already existed','#000', '#f00')
        }


    });
});
function toast (info,background,color){
Toastify({
  text: info,
  duration: 2000,
  destination: "https://github.com/apvarun/toastify-js",
  newWindow: true,
  close: true,
  gravity: "top", // `top` or `bottom`
  position: "center", // `left`, `center` or `right`
  stopOnFocus: true, // Prevents dismissing of toast on hover
  style: {
    background: "linear-gradient(to right, #00b09b, #96c93d)",
    color: color,
    fontSize: '1rem'
  },
  onClick: function(){} // Callback after click
}).showToast();
}