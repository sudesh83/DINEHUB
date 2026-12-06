const API="https://dinehub-m1ji.onrender.com/api";
async function post(path,body){const r=await fetch(API+path,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)});const d=await r.json();if(!r.ok)throw Error(d.message||"Request failed");return d}
document.getElementById("loginForm")?.addEventListener("submit",async e=>{e.preventDefault();const msg=document.getElementById("message");try{const d=await post("/auth/login",{email:email.value,password:password.value});localStorage.setItem("dinehub_token",d.token);localStorage.setItem("dinehub_user",JSON.stringify(d.user));location.href="index.html"}catch(x){msg.textContent=x.message+" (Start backend server first)"}})
document.getElementById("registerForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();

    const msg = document.getElementById("message");

    const nameValue = document.getElementById("name").value.trim();
    const emailValue = document.getElementById("email").value.trim();
    const passwordValue = document.getElementById("password").value;

    try {
        const d = await post("/auth/register", {
            name: nameValue,
            email: emailValue,
            password: passwordValue
        });

        localStorage.setItem("dinehub_token", d.token);
        localStorage.setItem("dinehub_user", JSON.stringify(d.user));

        location.href = "index.html";

    } catch (x) {
        msg.textContent = x.message;
    }
});