# Broadcast Chat App

A simple real-time chat application built with **Node.js**, **Express**, and **Socket.IO**.

I built this project to get hands-on experience with WebSockets and real-time communication. The app allows multiple users to connect, send messages instantly, and see when someone is typing.

Although the project is fairly small, it helped me better understand how real-time applications work and how Socket.IO handles client-server communication.

---

## Features

- Real-time message broadcasting
- Multiple users can chat at the same time
- Typing indicator
- Fast communication using Socket.IO
- Clean and lightweight frontend

---

## Tech Stack

### Backend
- Node.js
- Express.js
- Socket.IO

### Frontend
- HTML
- CSS
- JavaScript

---

## Project Structure

```
broadcast-app/
│
├── backend/
│   ├── src/
│   ├── package.json
│   └── package-lock.json
│
└── frontend/
    ├── index.html
    ├── style.css
    └── main.js
```

---

## Getting Started

### Clone the repository

```bash
git clone https://github.com/your-username/broadcast-app.git
cd broadcast-app
```

### Install dependencies

```bash
cd backend
npm install
```

### Run the server

```bash
npm run dev
```

The backend will start on:

```
http://localhost:3000
```

Finally, open the frontend using **Live Server** (or any local web server) and start chatting.

---

## How It Works

When a user sends a message, the server immediately broadcasts it to every connected client using Socket.IO.

The application also listens for typing events. While someone is typing, other users will briefly see a typing notification, making the chat feel more interactive.


## These are screen shots from project

![First photo](screen-shots/first_user.png)
![Second photo](./screen-shots/second.png).

---

## What I Learned

Working on this project helped me understand:

- How WebSockets differ from traditional HTTP requests
- How Socket.IO manages real-time communication
- Broadcasting events to all connected clients
- Handling multiple user connections
- Organizing a small full-stack Node.js project

---

## Future Improvements

There are plenty of features that could be added in the future, for example:

- User authentication
- Private messaging
- Chat rooms
- Online users list
- Message history stored in a database
- Message timestamps
- Emoji support
- Better responsive UI

---

## Why I Built This

This project is part of my backend learning journey. I wanted to build something that goes beyond a simple REST API and introduces real-time communication, which is widely used in modern applications like chat platforms, collaborative tools, and live dashboards.

---

## License

This project is open for learning and personal use.
