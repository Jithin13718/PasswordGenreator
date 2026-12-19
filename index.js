const characters = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z", "a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "~", "`", "!", "@", "#", "$", "%", "^", "&", "*", "(", ")", "_", "-", "+", "=", "{", "[", "}", "]", ",", "|", ":", ";", "<", ">", ".", "?", "/"];

let pone = document.getElementById("passone")
let ptwo = document.getElementById("passtwo")

function passgenerate(){
    let newpass = ""
    for(let i = 0; i < 15; i++){
        newpass += characters[Math.floor(Math.random() * characters.length)]
    }
    return newpass
}
function generate(){
    pone.textContent = passgenerate()
    ptwo.textContent = passgenerate()
}

function copyPassword(btnn){
    const text = btnn.textContent
    if(!text || text === "Copied!"){
        return
    }
    navigator.clipboard.writeText(text).then(() => {
        btnn.textContent = "Copied!"
        setTimeout(() => {
            if(btnn.textContent === "Copied!") btnn.textContent = text
        }, 1000)
    })
} 
pone.addEventListener("click",())
pone.addEventListener("click", () => copyPassword(pone))
ptwo.addEventListener("click", () => copyPassword(ptwo))