function page1Animation(){
    var tl = gsap.timeline()

    tl.from("nav h1, nav h4, nav button",{
    y:-30,
    opacity: 0,
    delay:1,
    duration:1,
    stagger: 0.1
    })

    tl.from(".center1 h1",{
    x:-200,
    opacity:0,
    duration:0.6,
    },"-=0.5")

    tl.from(".center1 p",{
    x:-100,
    opacity:0,
    duration:0.3,
})

tl.from(".center1 button",{
    opacity:0,
    duration:0.3
})

tl.from(".center2 img",{
    x:50,
    opacity:0,
    duration:0.8
},"-=0.5")

 
}



function page2Animation(){
    var tl2 = gsap.timeline({
        scrollTrigger:{
            trigger:".section2",
            scroller:"body",
            start:"top 50%",
            end:"top 0",
            scrub:2,
        }
    })

    tl2.from(".services",{
        y:100,
        opacity:0,
        duration:0.5,
    })

    tl2.from(".elem#e1  ",{
        x:-300,
        opacity:0,
        duration:1,
        scrub:2,

    },"anim1")

    tl2.from(".elem#e2 ",{
        x:300,
        opacity:0,
        duration:1,
        scrub:2,

    },"anim1")

    tl2.from(".elem#e3  ",{
        x:-300,
        opacity:0,
        duration:1,
        scrub:2,

    },"anim2")

    tl2.from(".elem#e4 ",{
        x:300,
        opacity:0,
        duration:1,
        scrub:2,
    },"anim2")

    tl2.reverse()
}


page1Animation()
page2Animation()

