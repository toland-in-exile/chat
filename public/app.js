
const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
const address = window.location.host;
const socket = new WebSocket(`${protocol}//${address}`);

console.log("Front-end loading!");

