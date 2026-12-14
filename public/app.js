
const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
const address = window.location.host;
const socket = new WebSocket(`${protocol}//${address}`);
const messageList = document.getElementById('messages');
const messageInput = document.getElementById('messageInput');
const chatForm = document.getElementById('chatForm');


console.log("Front-end loading!");


chatForm.addEventListener('submit', (event) => {
    event.preventDefault();
    socket.send(messageInput.value);
    messageInput.value = '';
});

socket.addEventListener('message', (event) => {
    let newMessage = document.createElement('li');
    newMessage.textContent = event.data;
    messageList.appendChild(newMessage);
});