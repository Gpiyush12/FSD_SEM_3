const{EventEmitter} = require('events');

class Event extends EventEmitter {}
const event = new Event();
button.on('click', () => console.log('Button  clicked!'));
button.on('mouseover', () => console.log('Mouse over button!')); 
button.emit('click');
button.emit('mouseover');
