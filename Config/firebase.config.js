const Firebase = require('firebase-admin');

const serviceAccount = require('../drive-add7a-firebase-adminsdk-fbsvc-382d02e481.json');

Firebase.initializeApp({
    credential: Firebase.credential.cert(serviceAccount),
    storageBucket: '//drive-add7a.firebasestorage.app',
});

module.exports = Firebase;
