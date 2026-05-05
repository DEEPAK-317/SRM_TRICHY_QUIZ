const fs = require('fs');
let t = fs.readFileSync('index.html', 'utf8');
t = t.replace(/\\`/g, '`');
t = t.replace(/\\\$/g, '$');
t = t.replace(/\\\\n/g, '\\n');
fs.writeFileSync('index.html', t);
console.log('Fixed syntax errors');
