(()=>{
const siteMenu=document.getElementById("site-menu");
document.addEventListener("keydown",event=>{
  if(event.key==="Escape" && siteMenu.open){
    siteMenu.open=false;
    siteMenu.querySelector("summary").focus();
  }
});
function closeOutside(event){
  if(siteMenu.open && !siteMenu.contains(event.target)) siteMenu.open=false;
}
document.addEventListener("click",closeOutside);
document.addEventListener("focusin",closeOutside);
siteMenu.querySelector("nav").addEventListener("click",event=>{
  if(event.target.closest("a")) siteMenu.open=false;
});
})();
