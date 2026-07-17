import EventHandler from 'events';

const eventHandler = new EventHandler();
// Example of creating a custom event
eventHandler.on('greet', (name) => {
    console.log(`Hello, ${name}!`);
})
// Example of triggering the custom event
eventHandler.emit('greet', 'Arun');