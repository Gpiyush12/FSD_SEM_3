const fs=require('fs');
fs.writeFileSync('example.txt','this is experiment 1','utf8');
console.log('File created successfully');

// const data =fs.readFileSync('example.txt','utf8');
// console.log('File content:',data);
fs.appendFileSync('example.txt','\nthis is new experiment 2','utf8');
console.log('Data appended successfully');

fs.unlinkSync('student1.txt');
consol.log('example file is deleted ');