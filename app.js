const express = require('express');
const path = require('path');
const http = require('http');
const { routesInit } = require('./routes/config_routes');
require('./db/connectDB');
const app = express();
app.use(express.json({ strict: false }));

routesInit(app);
const server = http.createServer(app);
app.use(express.static(path.join(__dirname, 'public')));
let port = 3000;
server.listen(port);