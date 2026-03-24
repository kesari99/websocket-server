import WebSocket, { WebSocketServer } from "ws";
import express from "express";

const app = express();
const server = app.listen(8080, () => {
  console.log(new Date(), "server startedat port 8080");
});

const wss = new WebSocketServer({ server });

let userCount = 0;

wss.on("connection", function connection(socket) {
  socket.on("error", console.error);

  socket.on("message", function message(data, isBinary) {
    wss.clients.forEach(function each(client){
      if(client.readyState === WebSocket.OPEN){
        client.send(data, {binary : isBinary})
      }
    })
    console.log(data.toString());
  });

  console.log("user count", ++userCount);

  socket.send("Hello message from server");
});
