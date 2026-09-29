// EXPERIMENT 1
// EventEmitter, DOM-like Events and Event Loop

const EventEmitter = require("events");



// PART 1: Custom EventEmitter

console.log("===== PART 1: CUSTOM EVENT EMITTER =====");

const emitter = new EventEmitter();

// Greet event
emitter.on("greet", (name) => {
    console.log("Hello " + name);
});

// Exit event
emitter.on("exit", () => {
    console.log("Exit event received");
});

// Trigger events
emitter.emit("greet", "Piyush");
emitter.emit("exit");


// PART 2: DOM-like Event Handling


console.log("\n===== PART 2: DOM-LIKE EVENT =====");

class Button extends EventEmitter {

    click() {
        this.emit("click");
    }

}

const button = new Button();

// Event listener
button.on("click", () => {
    console.log("Button clicked!");
});

// Trigger click event
button.click();



// PART 3: Node.js Event Loop


console.log("\n===== PART 3: EVENT LOOP =====");

console.log("1. Start");

setTimeout(() => {
    console.log("4. setTimeout");
}, 0);

setImmediate(() => {
    console.log("5. setImmediate");
});

process.nextTick(() => {
    console.log("3. process.nextTick");
});

console.log("2. End");