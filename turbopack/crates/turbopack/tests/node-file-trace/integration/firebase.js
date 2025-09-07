const firebase = require('firebase/app')
require('firebase/firestore')
require('firebase/database')

firebase.initializeApp({ projectId: 'noop' })
const store = firebase.firestore()

store
  .collection('users')
  .get()
  .then(
    () => {
      console.log('ok')
      process.exit(0)
    },
    (e) => {
      
      console.error(e)
      process.exit(1)
    }
  )
