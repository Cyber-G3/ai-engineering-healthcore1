"use strict";
const form = document.getElementById("request-form");
const status = document.getElementById("status");
const fields = Array.from(form.querySelectorAll("input,select"));
const today = () => { const d = new Date(); return [d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-"); };
document.getElementById("preferred_date").min = today();
function validate(field) {
 const v=field.value.trim(); let error="";
 if(field.required && !v) error="Please complete this field.";
 else if(field.id==="full_name" && (v.length<2 || v.length>120)) error="Enter a name between 2 and 120 characters.";
 else if(field.id==="email" && field.validity.typeMismatch) error="Enter a valid email address, such as demo@example.com.";
 else if(field.id==="phone" && v && (!/^\+?[\d\s().-]+$/.test(v) || v.replace(/\D/g,"").length<7 || v.replace(/\D/g,"").length>15)) error="Enter a phone number with 7–15 digits.";
 else if(field.id==="preferred_date" && (field.validity.badInput || v<today())) error="Choose today or a future date.";
 else if(field.tagName==="SELECT" && !Array.from(field.options).some(o=>o.value===v && v)) error="Select a listed option.";
 else if(!field.validity.valid) error="Check the format of this field.";
 document.getElementById(field.id+"-error").textContent=error;
 field.setAttribute("aria-invalid",String(Boolean(error)));
 field.classList.toggle("border-red-700",Boolean(error));
 return !error;
}
fields.forEach(f=>{["input","blur","change"].forEach(event=>f.addEventListener(event,()=>{status.textContent="";validate(f);}));});
form.addEventListener("submit",event=>{event.preventDefault();const invalid=fields.filter(f=>!validate(f));if(invalid.length){status.textContent="Please correct the highlighted fields.";invalid[0].focus();return;}form.reset();status.textContent="Demo request validated successfully. No data was sent and no appointment was booked.";});
form.addEventListener("reset",()=>{fields.forEach(f=>{f.removeAttribute("aria-invalid");f.classList.remove("border-red-700");document.getElementById(f.id+"-error").textContent="";});status.textContent="";});
document.getElementById("submit-button").disabled=false;
