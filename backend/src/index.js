import express from "express"
import { createServer } from "http"
import { Server } from "socket.io"



const app = express()

const server = createServer(app)
const io = new Server(server, {
    cors: {
        origin: ['http://127.0.0.1:5500']
    }
})
const clients = new Set()


io.on("connection", socket => {
    clients.add(socket)
    socket.on("message", (data) => {
        clients.forEach((value) => {
            value.emit("client", data)
        })
    })

    socket.on("messaging", (handler) => {
        clients.forEach((item) => {
            if (item.id !== socket.id) {
                item.emit("emit-writing-text", handler)
            }
        })
    })


    socket.on("stop.messaging", (handler) => {
        clients.forEach(item => {
            if (item.id !== socket.id) {
                item.emit("emit-c", handler)
            }
        })
    })
})






const startServer = () => {
    const port = process.env.PORT || 3000
    server.listen(port, () => {
        console.log(`Server running on http://localhost:${port}`)
    })
}

startServer()