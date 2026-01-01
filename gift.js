
document.addEventListener("DOMContentLoaded",function(){
  const btn=document.getElementById("openBank");
  const list=document.getElementById("bank-list");
  const toast=document.getElementById("toast");

  btn.onclick=()=>{list.classList.add("show");btn.style.display="none"};

  document.querySelectorAll(".copy-btn").forEach(b=>{
    b.onclick=()=>{
      navigator.clipboard.writeText(b.closest(".card").dataset.number);
      toast.classList.add("show");
      setTimeout(()=>toast.classList.remove("show"),1800);
    };
  });
});
