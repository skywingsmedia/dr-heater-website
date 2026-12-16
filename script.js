const CONTACT_EMAIL="drheater2@gmail.com";
const WHATSAPP_NUMBER="919374234140";

document.getElementById("year").textContent=new Date().getFullYear();

const toggle=document.querySelector(".toggle");
const nav=document.querySelector("nav");
toggle.addEventListener("click",()=>nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));

document.querySelectorAll("[data-product]").forEach(a=>a.addEventListener("click",()=>{
  const select=document.querySelector('select[name="product"]');
  const option=[...select.options].find(item=>item.text===a.dataset.product);
  if(option) select.value=option.text;
}));

function enquiryDetails(){
  const form=document.getElementById("enquiry");
  if(!form.reportValidity()) return null;
  const data=new FormData(form);
  return [
    "Hello DR Heater, I would like to enquire about your products.",
    "",
    "Name: "+(data.get("name")||""),
    "Company: "+(data.get("company")||""),
    "Email / Phone: "+(data.get("contact")||""),
    "Product: "+(data.get("product")||"Not specified"),
    "Requirement: "+(data.get("message")||"Not specified")
  ].join("\n");
}

document.getElementById("enquiry").addEventListener("submit",event=>{
  event.preventDefault();
  const message=enquiryDetails();
  if(!message) return;
  const subject=encodeURIComponent("Website enquiry - DR Heater");
  window.location.href="mailto:"+CONTACT_EMAIL+"?subject="+subject+"&body="+encodeURIComponent(message);
});

document.getElementById("whatsapp-submit").addEventListener("click",()=>{
  const message=enquiryDetails();
  if(!message) return;
  window.open("https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent(message),"_blank","noopener");
});

