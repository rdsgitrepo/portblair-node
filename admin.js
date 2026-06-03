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

router.use(function (req, res, next) {
  // do something with the request
  console.log(".................", req.query);
  let auth_token = req.query.auth_token;
  var resp = {};
  resp.status = "success";
  console.log(req.url);
  if (
    req.url.indexOf("/authenticate?") != -1 ||
    req.url.indexOf("/download/") != -1
  ) {
    next();
  } else {
    bu.checkSession(auth_token).then(
      (res) => {
        next(); // MUST call this or the routes wireqll not be hit
      },
      (err) => {
        resp.error = err;
        resp.status = "session-expired";
        res.send(JSON.stringify(resp));
      }
    );
  }
});

router.post(
  "/authenticate",
  urlencodedParser,
  async function (request, response) {
    var resp = {};
    resp.status = "success";
    console.log(request.body);
    bu.authenticate(request.body.username, request.body.password).then(
      (res) => {
        resp.data = res;
        resp.status = "success";
        request.session.user = JSON.stringify(res[0]);
        response.send(JSON.stringify(resp));
      },
      (err) => {
        resp.err = JSON.stringify(err);
        resp.message = "Username or Password are incorrect!";
        resp.status = "fail";
        response.send(JSON.stringify(resp));
      }
    );
  }
);

router.get("/locations/list", urlencodedParser, function (request, response) {
  run().catch((error) => console.log(error.stack));
  async function run() {
    var resp = {};
    resp.status = "success";
    console.log(request.body);
    bu.getLocations().then(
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
router.post(
  "/locations/save",
  urlencodedParser,
  async function (request, response) {
    var resp = {};
    resp.status = "success";
    // console.log(request.body);
    let imgDataUrl = request.body.img;
    // let base64Data = imgDataUrl.replace(/^data:image\/png;base64,/, "");
    if(imgDataUrl){
      let filePath = await bu.saveBase64DataIntoFile(imgDataUrl, "LOCATIONS");
      request.body.img = filePath;
    }
    bu.saveLocations(request.body).then(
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
);

router.get("/contact-us/list", urlencodedParser, function (request, response) {
  run().catch((error) => console.log(error.stack));
  async function run() {
    var resp = {};
    resp.status = "success";
    console.log(request.body);
    bu.getContactUs().then(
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
router.post(
  "/contact-us/save",
  urlencodedParser,
  async function (request, response) {
    var resp = {};
    resp.status = "success";
    console.log(request.body);
    bu.saveContactUs(request.body).then(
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
);

router.get("/areas/list", urlencodedParser, function (request, response) {
  run().catch((error) => console.log(error.stack));
  async function run() {
    var resp = {};
    resp.status = "success";
    console.log(request.body);
    bu.getAreas().then(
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
router.post(
  "/areas/save",
  urlencodedParser,
  async function (request, response) {
    var resp = {};
    resp.status = "success";
    console.log(request.body);
    bu.saveAreas(request.body).then(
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
);

router.get(
  "/property-types/list",
  urlencodedParser,
  function (request, response) {
    run().catch((error) => console.log(error.stack));
    async function run() {
      var resp = {};
      resp.status = "success";
      console.log(request.body);
      bu.getPropertyTypes().then(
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
router.post(
  "/property-types/save",
  urlencodedParser,
  async function (request, response) {
    var resp = {};
    resp.status = "success";
    console.log(request.body);
    bu.savePropertyTypes(request.body).then(
      (res) => {
        resp.data = res;
        resp.status = "success";
        response.send(JSON.stringify(resp));
      },
      (err) => {}
    );
  }
);

router.get("/carousel/list", urlencodedParser, function (request, response) {
  run().catch((error) => console.log(error.stack));
  async function run() {
    var resp = {};
    resp.status = "success";
    console.log(request.body);
    bu.getCarousel().then(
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
router.post(
  "/carousel/save",
  urlencodedParser,
  async function (request, response) {
    var resp = {};
    resp.status = "success";
    console.log(request.body);
    let imgDataUrl = request.body.img;
    // let base64Data = imgDataUrl.replace(/^data:image\/png;base64,/, "");
    if(imgDataUrl){
      let filePath = await bu.saveBase64DataIntoFile(imgDataUrl, "CAROUSALA");
      request.body.img = filePath;
    }
    bu.saveCarousel(request.body).then(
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
);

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
      bu.getAreasList(request.params.locationId).then(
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
    bu.getProperties().then(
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
router.post(
  "/properties/save",
  urlencodedParser,
  async function (request, response) {
    var resp = {};
    resp.status = "success";
    bu.saveProperties(request.body).then(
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
);

router.get("/about-us/list",
  urlencodedParser,
  function (request, response) {
    run().catch((error) => console.log(error.stack));
    async function run() {
      var resp = {};
      resp.status = "success";
      console.log(request.body);
      bu.getAboutUs().then(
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
router.post("/about-us/save",
  urlencodedParser,
  async function (request, response) {
    var resp = {};
    resp.status = "success";
    console.log(request.body);
    bu.saveAboutUs(request.body).then(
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
      bu.getPropertiesList(request.params.propertyType,request.params.locations,request.params.areas).then(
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
//properties/'+propertyId+'/details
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
