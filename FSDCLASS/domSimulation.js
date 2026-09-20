const { JSDOM } = require("jsdom");
const EventEmitter = require("events");

class Button extends EventEmitter {
    click() {
        console.log("Button clicked!");

        
        this.emit("click");
    }
}
 
