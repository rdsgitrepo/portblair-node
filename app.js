 var express = require('express');
var app = express();
var cors = require('cors');
var fs = require('fs');
const bodyParser = require('body-parser');
const path = require('path');
var request = require('request');
var http = require('http');
var https = require('https');
var moment = require('moment');

const httpsPort = 9001;
var options = {  
    key: fs.readFileSync('./key.pem', 'utf8'),  
    cert: fs.readFileSync('./server.crt', 'utf8')  
}; 
//var privateKey  = fs.readFileSync('sslcert/server.key', 'utf8');
//var certificate = fs.readFileSync('sslcert/server.crt', 'utf8');
const url = require('url');
var proxyServer = require('http-route-proxy');

app.use(bodyParser.json({limit: '500mb'}));
app.use(express.json({limit: '500mb'}));
app.use(express.urlencoded({limit: '500mb'}));
app.use(bodyParser.urlencoded({ extended: false }));
app.use('/static', express.static('public'));
app.use(express.static(__dirname + '/public/applots'));
app.use(cors({origin: ['https://portblairsmartcity.com','http://localhost','https://localhost']}));
const { createProxyMiddleware } = require('http-proxy-middleware');
var outerPath=path.join(__dirname);
const dotenv = require('dotenv');
dotenv.config({
  // path: path.join(__dirname,'.env'),
//   path: path.join(outerPath,'../.env'),
})

// var admin = require('./admin.js');  
// app.use('/admin', admin);  

// var customer = require('./customer.js');  
// app.use('/customer', customer);  

// var pages = require('./pages.js');  
// app.use('/', pages);  
// app.use('/api/authenticate', createProxyMiddleware({target: 'http://202.21.38.218:8080/portblair', changeOrigin: true}));
// app.use('/hrms', createProxyMiddleware({target: 'http://202.21.38.218:8080/hrms', changeOrigin: true}));
app.use('/pbmc', createProxyMiddleware({target: 'https://pbmc.gov.in/portblair', changeOrigin: true}));
// app.use('/apsf', createProxyMiddleware({target: 'http://202.21.38.218:8080', changeOrigin: true}));
// app.use('/apsfapi/api', createProxyMiddleware({target: 'http://202.21.38.218:8080/apsf', changeOrigin: true}));
app.use('/api/v1', createProxyMiddleware({target: 'https://portblairsmartcity.com/portblair', changeOrigin: true}));
// app.use('/api/', createProxyMiddleware({target: 'http://202.21.38.218:8080/hrms', changeOrigin: true}));


/*
 var proxy = require('http-proxy').createProxyServer({
    host: 'https://pbmc.gov.in/portblair',
     // port: 80
 });
 app.use('/pbmc', function(req, res, next) {

     proxy.web(req, res, {
         target: 'https://pbmc.gov.in/portblair'
     }, next);
 });*/

app.get('/applots', function(req,res) {
    res.sendFile(path.join(__dirname + '/index.html'));
	
});

// app.get('/*', function(req,res) {
//     res.sendFile(path.join(__dirname + '/public/applots/index.html'));
	
// });

// var customer = require('./customer.js');  
// app.use('/customer', customer);  

 var secureServer = https.createServer(options, app).listen(process.env.HTTPS_PORT,process.env.IP, () => {  
     var host = secureServer.address().address;
 	var port = secureServer.address().port;
 	console.log('Secure server at https://%s:%s', host, port); 
 });
var server = app.listen(process.env.HTTP_PORT,process.env.IP, function(){
	var host = server.address().address;
	var port = server.address().port;
	console.log('Http Server at http://%s:%s', host, port);
})