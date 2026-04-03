// gsap.from("#page1 img",{
//     scrollTrigger:{
//         trigger:"#page1 h1",
//         scroller:"body",
//         start:"top 30%",
//         end:"top 35%",
//         y:300,
//         opacity:0,
//         delay:1,
//         duration:1,
//         stagger:1
//     }

// })
// gsap.from("#nav",{
//     duration:"1",
//     scrollTrigger:{
//         trigger:"#nav",
//         scroller:"top 20%",
//         end:"top 8%",
//         markers:true,
//         scrub:1

//     }
// })

// gsap.from("#page1 h1",{


//     scrollTrigger:{
//         trigger:"#page1 h1",
//         scroller:"body",
//         start:"top 30%",
//         end:"top 35%",
//     y:300,
//     opacity:0,
//     delay:1,
//     duration:1,
//     stagger:1
// }
// })
// gsap.from("#nav",{
//     duration:"1",
// scrollTrigger:{
//     trigger:"#nav",
//     scroller:"body",
//     start:"top 20%",
//     end:"top 8%",
//     markers:true, 
//     scrub:1
// }
// })
// gsap.from("#page1 h1",{


//     scrollTrigger:{
//         trigger:"#page1 h1",
//         scroller:"body",
//         start:"top 30%",
//         end:"top 35%",
//     y:300,
//     opacity:0,
//     delay:1,
//     duration:1,
//     stagger:1
// }
// })
gsap.from("#page1",{
    scale:1.2,
    delay:1,
    duration:5,
    stagger:0.3
})




var h1Text = document.querySelector("h1").textContent

var splittedText = h1Text.split("")

var clutter = ""
splittedText.forEach(function(elem){
    clutter += `<span>${elem}</span>`
})

document.querySelector("#page9 h1").innerHTML = clutter

gsap.from("h1 span",{
    opacity:0,
    stagger:0.3,

    x:500,
    duration:2,
    delay:5
})

var h1Text = document.querySelector("h1").textContent

var splittedText = h1Text.split("")

var clutter = ""
splittedText.forEach(function(elem){
    clutter += `<span>${elem}</span>`
})
document.querySelector("#page7 h1").innerHTML = clutter

gsap.from("h1 span",{
    opacity:0,
    stagger:0.3,
    y:1000,
    duration:2,
    delay:5
})
// gsap.to("#page3 h1",{
//     transform:"translateX(-120%)",
//     scrollTrigger:{
//         trigger:"#page3 ",
//         scroller:"body",
//         scrub:1,
//         // markers:true,
//         // start:"top 0",
//         // end:"top -100%",
//         pin:true
//     }
   
// })












    
   




