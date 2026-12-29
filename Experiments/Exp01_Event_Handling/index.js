// Experiment 1: Custom EventEmitter, DOM-like events, and event loop
const EventEmitter = require('events');

// Part 1: Custom EventEmitter
class MyEmitter extends EventEmitter {}
const emitter = new MyEmitter();

emitter.on('greet', (name) => console.log(`Hello, ${name}!`));
emitter.on('exit', () => console.log('Exit event triggered.'));

emitter.emit('greet', 'Student');
emitter.emit('exit');

// Part 2: Simulate DOM-like event handling in Node.js
const button = new EventEmitter();
button.on('click', () => console.log('Button click event handled.'));
button.on('mouseover', () => console.log('Mouseover event handled.'));

button.emit('click');
button.emit('mouseover');

// Part 3: Visualize the event loop
console.log('1. Synchronous code');

setTimeout(() => console.log('4. setTimeout callback'), 0);
setImmediate(() => console.log('5. setImmediate callback'));
process.nextTick(() => console.log('2. process.nextTick callback'));

Promise.resolve().then(() => console.log('3. Promise callback'));
console.log('Synchronous code finished');
