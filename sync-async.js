console.log('task01');
console.log('task02');
console.log('task03');

console.log('\nwith a timeout');

console.log('task01');
setTimeout(() => console.log('task02'), 30); //30 in milisecond
setTimeout(() => console.log('task04'), 10);
console.log('task03');

