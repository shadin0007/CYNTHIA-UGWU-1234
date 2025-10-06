const scroll = new LocomotiveScroll({
    el: document.querySelector('#main'),
    smooth: true
});

function firstpageanim(){
    const tl = gsap.timeline();
    tl.from("#nav1",{
        y: '-20',
        opacity: 0,
        duration:1.4,
        ease: 'power2.inOut'

    })

    tl.to("#boundingelem",{
        y:0,
        ease:'power2.inOut',
        duration:2,
        delay:-0.8,
        stagger:.2
    })

    tl.from("#herofooter",{
        y:20,
        opacity:0,
        duration:1.4,
        ease: 'power2.inOut',
        stagger:0.3

    })
}

let timeout ;

function circleskew(){
    let xscale =1;
    let yscale =1;

    let xprev=0;
    let yprev=0;
    window.addEventListener("mousemove",(dets)=>{
        clearTimeout(timeout) 
       
       xscale =gsap.utils.clamp(0.8,1.4,dets.clientX-xprev);
       yscale=gsap.utils.clamp(0.8,1.4, dets.clientY -yprev)

         xprev =dets.clientX;
         yprev=dets.clientY;

         circlemouse(xscale,yscale)
         timeout=setTimeout(()=>{
             document.querySelector("#circle").style.transform =`translate(${dets.clientX}px,${dets.clientY}px) scale(${1}, ${1})`
         },100)
      
    })
}


function circlemouse(x,y){
    window.addEventListener("mousemove",(dets)=>{
        document.querySelector("#circle").style.transform =`translate(${dets.clientX}px,${dets.clientY}px) scale(${x}, ${y})`

    })
}

document.querySelectorAll("#imganim")
.forEach((imganim)=> {


    let rotate =0;
    let diff=0
imganim.addEventListener("mouseleave",()=>{

    gsap.to(imganim.querySelector("img"),{
    opacity:0,
    duration:0.5,
    ease:"power3"
 });
})
  imganim.addEventListener("mousemove",(dets)=>{

    

    let topcut =dets.clientY-imganim.getBoundingClientRect().top

    diff=dets.clientX-rotate
    rotate=dets.clientX
    

    
 gsap.to(imganim.querySelector("img"),{
    opacity:1,
    ease:'power3',
    top:topcut,
    left:dets.clientX,
    rotate:gsap.utils.clamp(-20,20,diff)
    

 })
 
  })


  

})


const container =document.querySelectorAll("#imganim")
       
    container.forEach((imganim)=>{
        const heading =imganim.querySelector("h1")

        imganim.addEventListener('mouseenter',()=>{
            heading.style.opacity=0.2
            heading.style.marginLeft='80px'
        })

        imganim.addEventListener("mouseleave",()=>{
             heading.style.opacity=0.6
            heading.style.marginLeft='0px'
        })
    })


firstpageanim();
circleskew();
circlemouse();
