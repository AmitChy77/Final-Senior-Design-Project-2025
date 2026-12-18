const $=s=>document.querySelector(s);
const all=s=>Array.from(document.querySelectorAll(s));
const demo=$('button.video');
demo.onclick=()=>{
 const frame=document.createElement('iframe');
 frame.src='https://www.youtube-nocookie.com/embed/'+demo.dataset.id+'?autoplay=1';
 frame.title=demo.getAttribute('aria-label');
 frame.allow='autoplay; encrypted-media; picture-in-picture';
 frame.allowFullscreen=true;
 const box=document.createElement('div');
 box.className='video';box.append(frame);demo.replaceWith(box);frame.focus();
};
const views=[
 ['arm.webp','Printed links and servo joints on the assembled arm.'],
 ['cad.png','SolidWorks model showing the link geometry and gripper.'],
 ['analysis.png','ANSYS rigid-body simulation showing total velocity at 0.78947 s.']
];
const buttons=all('.tabs button');
buttons.forEach((b,i)=>b.onclick=()=>{
 buttons.forEach(t=>t.setAttribute('aria-pressed',t===b));
 $('#visual').src=views[i][0];$('#visual').alt=views[i][1];
 $('#figure').textContent='FIG. 0'+(i+1);$('figcaption').textContent=views[i][1];
});
[97,97.4,96.1,97.3,97.3,97.3].forEach((v,i)=>{
 $('#bars').insertAdjacentHTML('beforeend','<div>Servo '+(i+1)+'<i><b style="width:'+v+'%"></b></i>'+v.toFixed(1)+'%</div>');
});
