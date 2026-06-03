var admin = require("firebase-admin");

var serviceAccount = require("./karumuri-70afa-firebase-adminsdk-w9e8b-39b13859a7.json");

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  databaseURL: "https://karumuri-70afa.firebaseio.com"
});

module.exports = function(title,body,userTokens){
    const message = {
        tokens: userTokens,
        notification:{
          title:title,
          body:body
        }
    }
    admin.messaging().sendMulticast(message)
    .then((response) => {
        console.log(response);
    },err => console.log(err));
}