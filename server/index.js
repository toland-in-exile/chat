import express from 'express';

const app = express();

function debug(req, res) {
    let health = {
        "Life" : "Connected",
        "Uptime" : process.uptime(),
        "Usage" : process.memoryUsage(),
        "Connections" : 0
    }
    res.json(health)
}

app.get('/debug', debug)

app.listen(3000)