import EventHub from "../src";

const eventHub = new EventHub()

console.assert(eventHub instanceof Object === true, 'eventHub 是个对象');

// on emit
let called = false
eventHub.on('xxx', (y) => {
  called = true
  console.log('called:' + called)
  console.assert(y === 'aaa')
})
eventHub.emit('xxx', 'aaa')

const eventHub2 = new EventHub()
let called2 = false
const fn1 = () => {
  called2 = true
}

eventHub2.on('yyy', fn1)
eventHub2.off('yyy', fn1)
eventHub2.emit('yyy')
setTimeout(() => {
  console.log(called2);
}, 1000)
