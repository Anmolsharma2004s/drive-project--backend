const multer = require('multer');
const firebaseStorage = require('multer-firebase-storage');
const firebase = require('../Config/firebase.config');  // make sure folder name is 'Config'
const serviceAccount = require('../drive-add7a-firebase-adminsdk-fbsvc-382d02e481.json');

const storage = firebaseStorage({
    credentials: firebase.credential.cert(serviceAccount),
    bucketName: '//drive-add7a.firebasestorage.app',
    unique:true,
});

const upload = multer({
    storage: storage,
});
console.log(upload)

module.exports = upload;