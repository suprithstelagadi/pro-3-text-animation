function breakthetext() {
    var h1 = document.querySelector("h1")

    var h1Text = h1.textContent   //sheriyans only text no inside h1 tag

    var splittedtext = h1Text.split("");

    var clutter = ""


    splittedtext.forEach(function (elem) {
        // console.log(elem)       every time loop runs each letter will be printed     

        clutter = clutter + `<span>${elem}</span>`
    })

    // console.log(clutter)

    h1.innerHTML = clutter
}

breakthetext()     //functn calling  

gsap.from("h1 span ",{
    y:100,
    opacity:0,
    duration:1,
    Delay:0.5,
    stagger:0.3   //try stagger: -3
})