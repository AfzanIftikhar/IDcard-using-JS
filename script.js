let form = document.querySelector("form")
let inputs = document.querySelectorAll("input")

let main = document.querySelector(".main")
form.addEventListener("submit" , function(dets){

    dets.preventDefault()
console.log(dets)
    let card = document.createElement("div")
    card.classList.add("card")

    let img = document.createElement("img")
    img.setAttribute("src" , inputs[0].value)
    
    

    let h2 = document.createElement("h1")
    h2.textContent = ` ${inputs[1].value}`
    h2.style.fontSize = "3rem"
    let h31 = document.createElement("h3")
    h31.textContent = ` F.Name : ${inputs[2].value}`

    let h32 = document.createElement("h3")
    h32.textContent = `Ph:Number :${inputs[3].value}`

    // h33 = document.createElement("h3")
    // h33.textContent = `${inputs[4].value}`


    card.appendChild(img)

    main.appendChild(card)

    card.appendChild(h2)
    card.appendChild(h31)
    card.appendChild(h32)
    // card.appendChild(h33)

    inputs.forEach((val) => {
        if(val.type !== "submit"){
            val.value = ""
        }

    })
    form.style.display = "none"

})




// let file = document.querySelector("#file")

// file.addEventListener("change" , filess)

// function filess(val){
//     console.log(val.target.files[0].name)
// }