const { error } = require('console')

const fs = require('fs').promises
fs.readFile('httpServer.js', 'utf-8')
  .then((data) => console.log('file content', data))
  .catch((err) => console.log('error reading file', err))
