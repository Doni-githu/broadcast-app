const socket = io("http://localhost:3000")
const message = document.getElementById("message")
const handler = document.getElementById("handler")
const chat = document.querySelector(".chat")

document.getElementById("send").onclick = () => {
    if (handler.value.length === 0 || message.value.length === 0) {
        return alert("You should fill both handler and message");
    }     
    socket.emit("message", { ms: message.value, handler: handler.value })
    message.value = ""
    socket.emit("stop.messaging", handler.value)
}


message.onchange = (e) => {
    e.preventDefault()
    if(handler.value.length !== 0){
        socket.emit("messaging", handler.value)
    } 
} 

socket.on("emit-writing-text", (handler) => {
    const chatMessage = document.createElement("p")
    chatMessage.id = handler
    chatMessage.textContent = `${handler}-writing message`
    chat.appendChild(chatMessage)
})

socket.on("emit-c", (handler) => {
    const nodeChild = document.getElementById(handler)
    nodeChild.remove()
})


socket.on("client", ({ms, handler}) => {

    const chatMessage = document.createElement("div")
    chatMessage.classList.add("chat_message")
    chatMessage.textContent = `${handler}:${ms}`

    chat.appendChild(chatMessage)

})

