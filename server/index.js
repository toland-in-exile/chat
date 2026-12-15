import express from 'express';
import  path  from 'path';
import http from 'http';
import { WebSocket, WebSocketServer } from 'ws';


const app = express();
const chatServer = http.createServer(app);
const wss = new WebSocketServer({ server: chatServer });
const interfaceHTML = path.join(import.meta.dirname, '../public');
console.log(interfaceHTML);


function debug(req, res) {
    let health = {
        "Life" : "Connected",
        "Uptime" : process.uptime(),
        "Usage" : process.memoryUsage(),
        "Connections" : wss.clients.size
    };
    res.json(health);
};

app.use(express.static(interfaceHTML));

app.use(express.json());

app.get('/debug', debug);

app.post('/api/register', (req, res) => {
    console.log(req.body);
});

wss.on('connection', (ws) => {
    console.log("Connection Established!");
    ws.on('close', (ws) => {console.log("Connection Closed!")});
    ws.on('message', (data) => {
        let rawMessage = data.toString();
        wss.clients.forEach( (self) => {
            if (self.readyState === WebSocket.OPEN) {
                self.send(rawMessage);
            };
        });
    });
});

wss.on('close', (ws) => {console.log("Connection closed!")});

chatServer.listen(3000);


