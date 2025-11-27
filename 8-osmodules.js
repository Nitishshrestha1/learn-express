const os = require('os')

// info about current users
const user = os.userInfo()

//method returns the system uptime in seconds
console.log(`the System uptime is: ${os.uptime()}`);

const currentOS = {
  name:os.type(),
  release:os.release(),
  totalMem:os.totalmem(),
  freemem:os.freemem()
}
console.log(currentOS)