emitter.on('order', (item) => {
  console.log(`Order received: ${item}`);
});

emitter.on('order', (item) => {
  console.log(`Sending confirmation email for: ${item}`);
});

emitter.emit('order', 'Pizza');
