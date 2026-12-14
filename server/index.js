import express from 'express';
import  path  from 'path';
import http from 'http';
import { WebSocketServer } from 'ws';


const app = express();
const chatServer = http.createServer(app);
const wss = new WebSocketServer({ chatServer });
const interfaceHTML = path.join(import.meta.dirname, '../public');


function debug(req, res) {
    let health = {
        "Life" : "Connected",
        "Uptime" : process.uptime(),
        "Usage" : process.memoryUsage(),
        "Connections" : wss.clients.size
    };
    res.json(health);
};

app.get('/debug', debug);

app.use(express.static(interfaceHTML));

wss.on('connection', (ws) => {
    console.log("Connection Established!");
    ws.on('close', (ws) => {console.log("Connection Closed!")});
});

wss.on('close', (ws) => {console.log("Connection closed!")});

chatServer.listen(3000);