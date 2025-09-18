const fs = require('fs');

fs.writeFileSync('message.txt', 'Hello from fs module!');


const data = fs.readFileSync('message.txt', 'utf8');
console.log('File content:', data);
