var request = require("request");
var express = require("express");
var router = express.Router();
var bodyParser = require("body-parser");
var moment = require("moment");
router.use(bodyParser.json({ type: "application/json" }));
var urlencodedParser = bodyParser.urlencoded({ extended: false });
router.use("/static", express.static("public"));
var session = require("express-session");
var path = require("path");
router.use(session({ secret: "ssshhhhh" }));
// const mysqldump = require('mysqldump');
var outerPath = path.join(__dirname);
const dotenv = require("dotenv");
dotenv.config({
  // path: path.join(__dirname,'.env'),
  //   path: path.join(outerPath,'../.env'),
});

var cors = require("cors");
router.use(cors());

var mysql = require("promise-mysql");
// var con = mysql.createConnection({host: "localhost",user: "root",password: "pandu@9691",multipleStatements: true,database:'pos'});
const getDbConnection = async () => {
  return await mysql.createConnection({
    host: "localhost",
    port: process.env.SQL_PORT,
    user: process.env.SQL_USERNAME,
    password: process.env.SQL_PASSWORD,
    multipleStatements: true,
    database: process.env.SQL_DB,
  });
};
const bu = require("./bu.js");

// router.use(function (req, res, next) {
//   // do something with the request
//   console.log(".................", req.query);
//   let auth_token = req.query.auth_token;
//   var resp = {};
//   resp.status = "success";
//   console.log(req.url);
//   if (
//     req.url.indexOf("/customer?") != -1 ||
//     req.url.indexOf("/download/") != -1
//   ) {
//     next();
//   } else {
//     bu.checkSession(auth_token).then(
//       (res) => {
//         next(); // MUST call this or the routes wireqll not be hit
//       },
//       (err) => {
//         resp.error = err;
//         resp.status = "session-expired";
//         res.send(JSON.stringify(resp));
//       }
//     );
//   }
// });

router.get("/locations/list", urlencodedParser, function (request, response) {
  run().catch((error) => console.log(error.stack));
  async function run() {
    var resp = {};
    resp.status = "success";
    console.log(request.body);
    bu.getLocations(true).then(
      (res) => {
        resp.data = res;
        resp.status = "success";
        response.send(JSON.stringify(resp));
      },
      (err) => {
        resp.err = JSON.stringify(err);
        resp.message = "Server fails!";
        resp.status = "fail";
        response.send(JSON.stringify(resp));
      }
    );
  }
});

router.get("/locations/list/popular", urlencodedParser, function (request, response) {
  run().catch((error) => console.log(error.stack));
  async function run() {
    var resp = {};
    resp.status = "success";
    console.log(request.body);
    bu.getPopularLocations(true).then(
      (res) => {
        resp.data = res;
        resp.status = "success";
        response.send(JSON.stringify(resp));
      },
      (err) => {
        resp.err = JSON.stringify(err);
        resp.message = "Server fails!";
        resp.status = "fail";
        response.send(JSON.stringify(resp));
      }
    );
  }
});

router.get("/contact-us/list", urlencodedParser, function (request, response) {
  run().catch((error) => console.log(error.stack));
  async function run() {
    var resp = {};
    resp.status = "success";
    console.log(request.body);
    bu.getContactUs(true).then(
      (res) => {
        resp.data = res;
        resp.status = "success";
        response.send(JSON.stringify(resp));
      },
      (err) => {
        resp.err = JSON.stringify(err);
        resp.message = "Server fails!";
        resp.status = "fail";
        response.send(JSON.stringify(resp));
      }
    );
  }
});

router.get("/areas/list", urlencodedParser, function (request, response) {
  run().catch((error) => console.log(error.stack));
  async function run() {
    var resp = {};
    resp.status = "success";
    console.log(request.body);
    bu.getAreas(true).then(
      (res) => {
        resp.data = res;
        resp.status = "success";
        response.send(JSON.stringify(resp));
      },
      (err) => {
        resp.err = JSON.stringify(err);
        resp.message = "Server fails!";
        resp.status = "fail";
        response.send(JSON.stringify(resp));
      }
    );
  }
});

router.get(
  "/property-types/list",
  urlencodedParser,
  function (request, response) {
    run().catch((error) => console.log(error.stack));
    async function run() {
      var resp = {};
      resp.status = "success";
      console.log(request.body);
      bu.getPropertyTypes(true).then(
        (res) => {
          resp.data = res;
          resp.status = "success";
          response.send(JSON.stringify(resp));
        },
        (err) => {
          resp.err = JSON.stringify(err);
          resp.message = "Server fails!";
          resp.status = "fail";
          response.send(JSON.stringify(resp));
        }
      );
    }
  }
);

router.get("/carousel/list", urlencodedParser, function (request, response) {
  run().catch((error) => console.log(error.stack));
  async function run() {
    var resp = {};
    resp.status = "success";
    console.log(request.body);
    bu.getCarousel(true).then(
      (res) => {
        resp.data = res;
        resp.status = "success";
        response.send(JSON.stringify(resp));
      },
      (err) => {
        resp.err = JSON.stringify(err);
        resp.message = "Server fails!";
        resp.status = "fail";
        response.send(JSON.stringify(resp));
      }
    );
  }
});

router.get("/download/image", urlencodedParser, function (request, response) {
  run().catch((error) => console.log(error.stack));
  async function run() {
    var resp = {};
    resp.status = "success";
    console.log(request.query);
    let imgUrl = __dirname + request.query.img;
    response.download(imgUrl);
  }
});

router.get(
  "/location/:locationId/areas/list",
  urlencodedParser,
  function (request, response) {
    run().catch((error) => console.log(error.stack));
    async function run() {
      var resp = {};
      resp.status = "success";
      console.log(request.body);
      bu.getAreasList(request.params.locationId,true).then(
        (res) => {
          resp.data = res;
          resp.status = "success";
          response.send(JSON.stringify(resp));
        },
        (err) => {
          resp.err = JSON.stringify(err);
          resp.message = "Server fails!";
          resp.status = "fail";
          response.send(JSON.stringify(resp));
        }
      );
    }
  }
);

router.get("/properties/list", urlencodedParser, function (request, response) {
  run().catch((error) => console.log(error.stack));
  async function run() {
    var resp = {};
    resp.status = "success";
    console.log(request.body);
    bu.getProperties(true).then(
      (res) => {
        resp.data = res;
        resp.status = "success";
        response.send(JSON.stringify(resp));
      },
      (err) => {
        resp.err = JSON.stringify(err);
        resp.message = "Server fails!";
        resp.status = "fail";
        response.send(JSON.stringify(resp));
      }
    );
  }
});

router.get("/about-us/list",
  urlencodedParser,
  function (request, response) {
    run().catch((error) => console.log(error.stack));
    async function run() {
      var resp = {};
      resp.status = "success";
      console.log(request.body);
      bu.getAboutUs(true).then(
        (res) => {
          resp.data = res;
          resp.status = "success";
          response.send(JSON.stringify(resp));
        },
        (err) => {
          resp.err = JSON.stringify(err);
          resp.message = "Server fails!";
          resp.status = "fail";
          response.send(JSON.stringify(resp));
        }
      );
    }
  }
);

router.get(
  "/areas/:locations/location/list",
  urlencodedParser,
  function (request, response) {
    run().catch((error) => console.log(error.stack));
    async function run() {
      var resp = {};
      resp.status = "success";
      console.log(request.body);
      bu.getAreasList(request.params.locations).then(
        (res) => {
          resp.data = res;
          resp.status = "success";
          response.send(JSON.stringify(resp));
        },
        (err) => {
          resp.err = JSON.stringify(err);
          resp.message = "Server fails!";
          resp.status = "fail";
          response.send(JSON.stringify(resp));
        }
      );
    }
  }
);

router.get(
  "/properties/:propertyType/:locations/:areas/list",
  urlencodedParser,
  function (request, response) {
    run().catch((error) => console.log(error.stack));
    async function run() {
      var resp = {};
      resp.status = "success";
      console.log(request.body);
      bu.getPropertiesList(request.params.propertyType,request.params.locations,request.params.areas,true).then(
        (res) => {
          resp.data = res;
          resp.status = "success";
          response.send(JSON.stringify(resp));
        },
        (err) => {
          resp.err = JSON.stringify(err);
          resp.message = "Server fails!";
          resp.status = "fail";
          response.send(JSON.stringify(resp));
        }
      );
    }
  }
);

router.get(
  "/properties/location/:locations/list",
  urlencodedParser,
  function (request, response) {
    run().catch((error) => console.log(error.stack));
    async function run() {
      var resp = {};
      resp.status = "success";
      console.log(request.body);
      bu.getPropertiesListByLocation(request.params.locations,true).then(
        (res) => {
          resp.data = res;
          resp.status = "success";
          response.send(JSON.stringify(resp));
        },
        (err) => {
          resp.err = JSON.stringify(err);
          resp.message = "Server fails!";
          resp.status = "fail";
          response.send(JSON.stringify(resp));
        }
      );
    }
  }
);

router.get(
    "/properties/latest/list",
    urlencodedParser,
    function (request, response) {
      run().catch((error) => console.log(error.stack));
      async function run() {
        var resp = {};
        resp.status = "success";
        console.log(request.body);
        bu.getLatestPropertiesList().then(
          (res) => {
            resp.data = res;
            resp.status = "success";
            response.send(JSON.stringify(resp));
          },
          (err) => {
            resp.err = JSON.stringify(err);
            resp.message = "Server fails!";
            resp.status = "fail";
            response.send(JSON.stringify(resp));
          }
        );
      }
    }
  );

router.get(
    "/properties/:propertyId/details",
    urlencodedParser,
    function (request, response) {
      run().catch((error) => console.log(error.stack));
      async function run() {
        var resp = {};
        resp.status = "success";
        console.log(request.body);
        bu.getPropertiesById(request.params.propertyId).then(
          (res) => {
            resp.data = res;
            resp.status = "success";
            response.send(JSON.stringify(resp));
          },
          (err) => {
            resp.err = JSON.stringify(err);
            resp.message = "Server fails!";
            resp.status = "fail";
            response.send(JSON.stringify(resp));
          }
        );
      }
    }
  );

module.exports = router;
