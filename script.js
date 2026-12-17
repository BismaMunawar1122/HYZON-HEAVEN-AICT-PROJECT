// Footer year
function setYear(){const y=document.getElementById("year");if(y){y.textContent=new Date().getFullYear();}}

// Contact form validation
function setError(input,msg){input.classList.toggle("is-invalid",msg!=="");const fb=input.nextElementSibling;if(fb){fb.textContent=msg;}return msg==="";}
function validateForm(e){
  e.preventDefault();
  const f=e.target;let ok=true;
  const name=f.querySelector("#name"),email=f.querySelector("#email"),phone=f.querySelector("#phone"),msg=f.querySelector("#message");
  ok=setError(name,name.value.trim()===""?"Please enter your name.":"")&&ok;
  ok=setError(email,/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)?"":"Please enter a valid email.")&&ok;
  ok=setError(phone,/^03\d{2}-?\d{7}$/.test(phone.value)?"":"Use format 03XX-XXXXXXX.")&&ok;
  ok=setError(msg,msg.value.trim().length>=10?"":"Message must be at least 10 characters.")&&ok;
  const box=document.getElementById("formResult");
  if(ok){box.innerHTML='<div class="alert alert-success">Thank you! Your message has been sent.</div>';f.reset();updateCount();}
  else{box.innerHTML='<div class="alert alert-danger">Please fix the errors above.</div>';}
}
function updateCount(){const m=document.getElementById("message"),c=document.getElementById("charCount");if(m&&c){c.textContent=m.value.length+" characters";}}

// Product filter + search
let activeCat="all";
function applyFilter(){
  const q=(document.getElementById("search")||{value:""}).value.toLowerCase();
  document.querySelectorAll(".product").forEach(function(p){
    const show=(activeCat==="all"||p.dataset.cat===activeCat)&&p.dataset.name.toLowerCase().includes(q);
    p.style.display=show?"":"none";
  });
}

// Cart
let count=0,total=0;
function addToCart(e){
  count++;total+=Number(e.target.dataset.price);
  document.getElementById("cartCount").textContent=count;
  document.getElementById("cartTotal").textContent=total;
}

document.addEventListener("DOMContentLoaded",function(){
  setYear();
  const form=document.getElementById("contactForm");
  if(form){form.addEventListener("submit",validateForm);document.getElementById("message").addEventListener("input",updateCount);}
  document.querySelectorAll(".filter-btn").forEach(function(b){
    b.addEventListener("click",function(){
      document.querySelectorAll(".filter-btn").forEach(x=>x.classList.remove("active"));
      b.classList.add("active");activeCat=b.dataset.filter;applyFilter();
    });
  });
  const s=document.getElementById("search");if(s){s.addEventListener("input",applyFilter);}
  document.querySelectorAll(".add-btn").forEach(b=>b.addEventListener("click",addToCart));
  const top=document.getElementById("topBtn");
  window.addEventListener("scroll",function(){top.style.display=window.scrollY>300?"block":"none";});
  top.addEventListener("click",function(){window.scrollTo({top:0,behavior:"smooth"});});
});
