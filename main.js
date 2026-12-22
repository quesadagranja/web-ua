const palette=['#42658e','#a16b42','#448577','#8565a1','#b65364'];
for(let i=palette.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[palette[i],palette[j]]=[palette[j],palette[i]];}
document.querySelectorAll('.initial').forEach((el,i)=>el.style.color=palette[i]);
const photo=document.querySelector('.portrait img');
if(photo){const show=()=>{if(photo.naturalWidth){photo.hidden=false;photo.previousElementSibling.hidden=true;}};photo.addEventListener('load',show);if(photo.complete)show();}
