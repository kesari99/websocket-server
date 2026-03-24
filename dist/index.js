import http from 'node:http';
import WebSocket, { WebSocketServer } from 'ws';
const server = http.createServer(function (req, res) {
    console.log('request recieved for url' + req.url);
    res.end("hi there");
});
const wss = new WebSocketServer({ server });
wss.on('connection', function connection(socket) {
    socket.on('error', console.error);
    socket.on('message', function message(data, isBinary) {
        wss.clients.forEach(function each(client) {
            if (client.readyState === WebSocket.OPEN) {
                client.send(data, { binary: isBinary });
            }
        });
    });
    socket.send('Hello message from server');
});
server.listen(8080, function () {
    console.log((new Date()) + 'server started at port 8080');
});
//# sourceMappingURL=index.js.map