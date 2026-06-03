"use strict";
const dotenv = require("dotenv");
var fs = require("fs");

dotenv.config({
  // path: path.join(__dirname,'.env'),
  //   path: path.join(outerPath,'../.env'),
});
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
Date.prototype.yyyymmdd = function () {
  var yyyy = this.getFullYear();
  var mm =
    this.getMonth() < 9 ? "0" + (this.getMonth() + 1) : this.getMonth() + 1; // getMonth() is zero-based
  var dd = this.getDate() < 10 ? "0" + this.getDate() : this.getDate();
  return yyyy + "-" + mm + "-" + dd;
};
module.exports = {
  authenticate: async function (username, password) {
    return new Promise(async (resolve, reject) => {
      let resp = { status: "success" };
      try {
        var connection = await getDbConnection();
        var qry =
          `
                select 
                id, username, password, name, mobile, role, auth_token, status
                from users 
                where 
                    username='` +
          username +
          `' 
                and 
                    password='` +
          password +
          `'
                `;
        console.log(qry);
        var result = await connection.query(qry);
        if (result != null && result.length > 0) {
          let auth_token = new Date().getTime();
          var updateQry =
            "update users set auth_token='" +
            auth_token +
            "' where id=" +
            result[0].id;
          console.log("LLOOOOOOOOOOOO", updateQry);
          await connection.query(updateQry);
          resp.status = "success";
          resp.auth_token = auth_token;
          resp.name = result[0].name;
          return resolve(resp);
        } else {
          resp.status = "fail";
          resp.message = "Authentication failed!";
          return reject(resp);
        }
      } catch (error) {
        console.error(error);
        console.log(error.code);
        resp.status = "fail";
        resp.message = "Server error!";
        resp.error = error;
        return reject(resp);
      } finally {
        if (connection && connection.end) await connection.end();
      }
    });
  },
  checkSession: async function (auth_key) {
    return new Promise(async (resolve, reject) => {
      let resp = { status: "success" };
      try {
        var connection = await getDbConnection();
        var qry =
          `
                select 
                id, username, password, name, mobile, role, auth_token, status
                from users 
                where 
                    auth_token='` +
          auth_key +
          `' 
                `;
        console.log(qry);
        var result = await connection.query(qry);
        if (result != null && result.length > 0) {
          resp.status = "success";
          resolve(result);
        } else {
          resp.status = "fail";
          resp.message = "Session expired!";
          return reject(resp);
        }
      } catch (error) {
        console.error(error);
        console.log(error.code);
        resp.status = "fail";
        resp.message = "Server error!";
        resp.error = error;
        return reject(resp);
      } finally {
        if (connection && connection.end) await connection.end();
      }
    });
  },

  saveLocations: async function (formData) {
    return new Promise(async (resolve, reject) => {
      let resp = { status: "success" };
      try {
        var connection = await getDbConnection();
        var qry =
          `
                    insert into locations(name, address, img, isPopularPlace, status, created_by, created_date, updated_date) 
                    values('` +
          formData.name +
          `','` +
          formData.address +
          `','` +
          formData.img +
          `',` +
          formData.isPopularPlace +
          `,'` +
          formData.status +
          `','` +
          1 +
          `','` +
          new Date().yyyymmdd() +
          `','` +
          new Date().yyyymmdd() +
          `')
                `;
        if (formData.id != 0) {
          qry =
            `update locations set name='` +
            formData.name +
            `', address='` +
            formData.address +
            `', img=` +
            (formData.img?"'"+formData.img+"'":"img")+
            `, isPopularPlace=` +
            (formData.isPopularPlace)+
            `, status='` +
            formData.status +
            `',updated_date='` +
            new Date().yyyymmdd() +
            `' where id=` +
            formData.id;
        }
        console.log(qry);
        var result = await connection.query(qry);
        if (result != null) {
          resp.status = "success";
          resp.message = "Successfully saved!";
          resp.data = result;
          return resolve(resp);
        } else {
          resp.status = "fail";
          resp.message = "Authentication failed!";
          return reject(resp);
        }
      } catch (error) {
        console.error(error);
        console.log(error.code);
        resp.status = "fail";
        resp.message = "Server error!";
        resp.error = error;
        return reject(resp);
      } finally {
        if (connection && connection.end) await connection.end();
      }
    });
  },
  getLocations: async function (flag) {
    return new Promise(async (resolve, reject) => {
      try {
        
        var connection = await getDbConnection();
        var qry = `
                select 
                id, name, address, img, isPopularPlace, status
                from locations 
                `;
        if(flag){
          qry += `where status='ACTIVE'`;
        }
        console.log(qry);
        var result = await connection.query(qry);
        return resolve(result);
      } catch (error) {
        console.error(error);
        console.log(error.code);
        return reject(error);
      } finally {
        if (connection && connection.end) await connection.end();
      }
    });
  },

  getPopularLocations: async function (flag) {
    return new Promise(async (resolve, reject) => {
      try {
        
        var connection = await getDbConnection();
        var qry = `
                select 
                id, name, address, img, isPopularPlace, status
                from locations 
                `;
        if(flag){
          qry += `where status='ACTIVE' and isPopularPlace=true`;
        }else{
          qry += `where isPopularPlace=true`;
        }
        console.log(qry);
        var result = await connection.query(qry);
        return resolve(result);
      } catch (error) {
        console.error(error);
        console.log(error.code);
        return reject(error);
      } finally {
        if (connection && connection.end) await connection.end();
      }
    });
  },

  saveContactUs: async function (formData) {
    return new Promise(async (resolve, reject) => {
      let resp = { status: "success" };
      try {
        var connection = await getDbConnection();
        var qry =
          `
                    insert into contact_us(phones, emails, address, facebook, twitter, instagram, youtube, status) 
                    values('` +
          formData.phones +
          `','` +
          formData.emails +
          `','` +
          formData.address +
          `','` +
          formData.facebook +
          `', '` +
          formData.twitter +
          `', '` +
          formData.instagram +
          `', '` +
          formData.youtube +
          `', '` +
          formData.status +
          `')
                `;
        if (formData.id != 0) {
          qry =
            `update contact_us 
            set phones='` +
            formData.phones +
            `',
                emails='` +
            formData.emails +
            `', 
                address='` +
            formData.address +
            `', 
                facebook='` +
            formData.facebook +
            `', 
                twitter='` +
            formData.twitter +
            `',
                instagram='` +
            formData.instagram +
            `',
                youtube='` +
            formData.youtube +
            `',
                status='` +
            formData.status +
            `' 
            where id=` +
            formData.id;
        }
        console.log(qry);
        var result = await connection.query(qry);
        if (result != null) {
          resp.status = "success";
          resp.message = "Successfully saved!";
          return resolve(resp);
        } else {
          resp.status = "fail";
          resp.message = "Authentication failed!";
          return reject(resp);
        }
      } catch (error) {
        console.error(error);
        console.log(error.code);
        resp.status = "fail";
        resp.message = "Server error!";
        resp.error = error;
        return reject(resp);
      } finally {
        if (connection && connection.end) await connection.end();
      }
    });
  },
  getContactUs: async function (flag) {
    return new Promise(async (resolve, reject) => {
      try {
        var connection = await getDbConnection();
        var qry = `
                select 
                id, phones, emails, address, facebook, twitter, instagram, youtube, status
                from contact_us 
                `;
                if(flag){
                  qry += `where status='ACTIVE'`;
                }
        console.log(qry);
        var result = await connection.query(qry);
        return resolve(result);
      } catch (error) {
        console.error(error);
        console.log(error.code);
        return reject(error);
      } finally {
        if (connection && connection.end) await connection.end();
      }
    });
  },

  saveAreas: async function (formData) {
    return new Promise(async (resolve, reject) => {
      let resp = { status: "success" };
      try {
        var connection = await getDbConnection();
        var qry =
          `
                    insert into areas(locations, name, status) 
                    values('` +
          formData.locations +
          `','` +
          formData.name +
          `', '` +
          formData.status +
          `')
                `;
        if (formData.id != 0) {
          qry =
            `update areas set locations='` +
            formData.locations +
            `', name='` +
            formData.name +
            `', status='` +
            formData.status +
            `' where id=` +
            formData.id;
        }
        console.log(qry);
        var result = await connection.query(qry);
        if (result != null) {
          resp.status = "success";
          resp.message = "Successfully saved!";
          resp.data = result;
          return resolve(resp);
        } else {
          resp.status = "fail";
          resp.message = "Authentication failed!";
          return reject(resp);
        }
      } catch (error) {
        console.error(error);
        console.log(error.code);
        resp.status = "fail";
        resp.message = "Server error!";
        resp.error = error;
        return reject(resp);
      } finally {
        if (connection && connection.end) await connection.end();
      }
    });
  },
  getAreas: async function (flag) {
    return new Promise(async (resolve, reject) => {
      try {
        var connection = await getDbConnection();
        var qry = `
                select 
                id, locations, name, status
                from areas 
                `;
                if(flag){
                  qry += `where status='ACTIVE'`;
                }
        console.log(qry);
        var result = await connection.query(qry);
        return resolve(result);
      } catch (error) {
        console.error(error);
        console.log(error.code);
        return reject(error);
      } finally {
        if (connection && connection.end) await connection.end();
      }
    });
  },

  savePropertyTypes: async function (formData) {
    return new Promise(async (resolve, reject) => {
      let resp = { status: "success" };
      try {
        var connection = await getDbConnection();
        var qry =
          `
                insert into property_types(name, status, created_by, created_date, updated_date) 
                values('` +
          formData.name +
          `','` +
          formData.status +
          `','` +
          1 +
          `','` +
          new Date().yyyymmdd() +
          `','` +
          new Date().yyyymmdd() +
          `')
            `;
        if (formData.id != 0) {
          qry =
            `update property_types set name='` +
            formData.name +
            `', status='` +
            formData.status +
            `',updated_date='` +
            new Date().yyyymmdd() +
            `' where id=` +
            formData.id;
        }
        console.log(qry);
        var result = await connection.query(qry);
        if (result != null) {
          resp.status = "success";
          resp.message = "Successfully saved!";
          return resolve(resp);
        } else {
          resp.status = "fail";
          resp.message = "Authentication failed!";
          return reject(resp);
        }
      } catch (error) {
        console.error(error);
        console.log(error.code);
        resp.status = "fail";
        resp.message = "Server error!";
        resp.error = error;
        return reject(resp);
      } finally {
        if (connection && connection.end) await connection.end();
      }
    });
  },
  getPropertyTypes: async function (flag) {
    return new Promise(async (resolve, reject) => {
      try {
        var connection = await getDbConnection();
        var qry = `
            select
            id, name, status
            from property_types
            `;
            if(flag){
              qry += `where status='ACTIVE'`;
            }
        console.log(qry);
        var result = await connection.query(qry);
        return resolve(result);
      } catch (error) {
        console.error(error);
        console.log(error.code);
        return reject(error);
      } finally {
        if (connection && connection.end) await connection.end();
      }
    });
  },

  getCarousel: async function (flag) {
    return new Promise(async (resolve, reject) => {
      try {
        var connection = await getDbConnection();
        var qry = `
                select 
                id, title, description, img, status, created_date
                from carousel 
                `;
                if(flag){
                  qry += `where status='ACTIVE'`;
                }
        console.log(qry);
        var result = await connection.query(qry);
        return resolve(result);
      } catch (error) {
        console.error(error);
        console.log(error.code);
        return reject(error);
      } finally {
        if (connection && connection.end) await connection.end();
      }
    });
  },
  saveCarousel: async function (formData) {
    return new Promise(async (resolve, reject) => {
      let resp = { status: "success" };
      try {
        var connection = await getDbConnection();
        var qry =
          `
                    insert into carousel(title, description, img, status, created_by, created_date, updated_date) 
                    values('` +
          formData.title +
          `','` +
          formData.description +
          `','` +
          formData.img +
          `','` +
          formData.status +
          `','` +
          1 +
          `','` +
          new Date().yyyymmdd() +
          `','` +
          new Date().yyyymmdd() +
          `')
                `;
        if (formData.id != 0) {
          qry =
            `update carousel set title='` +
            formData.title +
            `', 
                    description='` +
            formData.description +
            `', img='` +
            formData.img +
            `', 
                    status='` +
            formData.status +
            `',
                    updated_date='` +
            new Date().yyyymmdd() +
            `' 
                    where id=` +
            formData.id;
        }
        console.log(qry);
        var result = await connection.query(qry);
        if (result != null) {
          resp.status = "success";
          resp.message = "Successfully saved!";
          return resolve(resp);
        } else {
          resp.status = "fail";
          resp.message = "Authentication failed!";
          return reject(resp);
        }
      } catch (error) {
        console.error(error);
        console.log(error.code);
        resp.status = "fail";
        resp.message = "Server error!";
        resp.error = error;
        return reject(resp);
      } finally {
        if (connection && connection.end) await connection.end();
      }
    });
  },

  saveBase64DataIntoFile: async function (baseImage, key) {
    /*path of the folder where your project is saved. (In my case i got it from config file, root path of project).*/
    const uploadPath = "/images";
    //path of folder where you want to save the image.
    const localPath = `${uploadPath}/uploads/` + key + `/`;
    //Find extension of file
    const ext = baseImage.substring(
      baseImage.indexOf("/") + 1,
      baseImage.indexOf(";base64")
    );
    const fileType = baseImage.substring(
      "data:".length,
      baseImage.indexOf("/")
    );
    //Forming regex to extract base64 data of file.
    const regex = new RegExp(`^data:${fileType}\/${ext};base64,`, "gi");
    //Extract base64 data.
    const base64Data = baseImage.replace(regex, "");
    const filename = `${new Date().getTime()}.${ext}`;

    //Check that if directory is present or not.
    if (!fs.existsSync(__dirname + "/images")) {
      fs.mkdirSync(__dirname + "/images");
    }
    if (!fs.existsSync(__dirname + `${uploadPath}/uploads/`)) {
      fs.mkdirSync(__dirname + `${uploadPath}/uploads/`);
    }
    if (!fs.existsSync(__dirname + localPath)) {
      fs.mkdirSync(__dirname + localPath);
    }
    fs.writeFileSync(__dirname + localPath + filename, base64Data, "base64");
    return localPath + filename;
  },

  getAreasList: async function (selectedLocationId,flag) {
    return new Promise(async (resolve, reject) => {
      try {
        var connection = await getDbConnection();
        var qry = `
                select 
                id, locations, name, status
                from areas where locations = ${selectedLocationId}
                `;
                if(flag){
                  qry += ` and status='ACTIVE'`;
                }
        console.log(qry);
        var result = await connection.query(qry);
        return resolve(result);
      } catch (error) {
        console.error(error);
        console.log(error.code);
        return reject(error);
      } finally {
        if (connection && connection.end) await connection.end();
      }
    });
  },

  saveProperties: async function (formData) {
    return new Promise(async (resolve, reject) => {
      let resp = { status: "success" };
      try {

        var connection = await getDbConnection();
        let imgArr = [];
        if(formData.imgArr){
            for(var i=0;i<formData.imgArr.length;i++){
                var file = formData.imgArr[i].substring(0,4);
                if(file == 'data'){
                    let filePath = await this.saveBase64DataIntoFile(formData.imgArr[i], "PROPERTIES");
                    imgArr.push(filePath);
                }else{
                    imgArr.push(formData.imgArr[i]);
                }
            }
        }
        let img_arr = imgArr.join(",");
        var qry =
          `
                    insert into properties(location, area, title, address, description, features, highlights, rate_per_sqyd, payment_duration, allotment_amount, total_cost, area_sqft, north_east_corner_extra_amt, north_west_corner_extra_amt, south_east_corner_extra_amt, soth_west_corner_extra_amt, land_for, property_type, home_amenities, lat, lng, near_by_place,status,img_arr) 
                    values('` +
          formData.location +
          `','` +
          formData.area +
          `','` +
          formData.title +
          `','` +
          formData.address +
          `','` +
          formData.description +
          `','` +
          formData.features +
          `','` +
          formData.highlights +
          `','` +
          (formData.rate_per_sqyd?formData.rate_per_sqyd:0) +
          `','` +
          (formData.payment_duration?formData.payment_duration:0) +
          `','` +
          (formData.allotment_amount?formData.allotment_amount:0) +
          `','` +
          (formData.total_cost?formData.total_cost:0) +
          `','` +
          (formData.area_sqft?formData.area_sqft:0) +
          `','` +
          (formData.north_east_corner_extra_amt?formData.north_east_corner_extra_amt:0) +
          `','` +
          (formData.north_west_corner_extra_amt?formData.north_west_corner_extra_amt:0) +
          `','` +
          (formData.south_east_corner_extra_amt?formData.south_east_corner_extra_amt:0) +
          `','` +
          (formData.soth_west_corner_extra_amt?formData.soth_west_corner_extra_amt:0) +
          `','` +
          formData.land_for +
          `','` +
          formData.property_type +
          `','` +
          formData.homeamenities +
          `','` +
          formData.lat +
          `','` +
          formData.lng +
          `','` +
          formData.near_by_place +
          `','` +
          formData.status +
          `','` +
          img_arr +
          `')
                `;
        if (formData.id != 0) {
          qry =
            `update properties set location='` +
            formData.location +
            `', area='` +
            formData.area +
            `', title='` +
            formData.title +
            `', address='` +
            formData.address +
            `', description='` +
            formData.description +
            `', features='` +
            formData.features +
            `', highlights='` +
            formData.highlights +
            `', rate_per_sqyd='` +
            formData.rate_per_sqyd +
            `', payment_duration='` +
            formData.payment_duration +
            `', allotment_amount='` +
            formData.allotment_amount +
            `', total_cost='` +
            formData.total_cost +
            `', area_sqft='` +
            formData.area_sqft +
            `', north_east_corner_extra_amt='` +
            formData.north_east_corner_extra_amt +
            `', north_west_corner_extra_amt='` +
            formData.north_west_corner_extra_amt +
            `', south_east_corner_extra_amt='` +
            formData.south_east_corner_extra_amt +
            `', soth_west_corner_extra_amt='` +
            formData.soth_west_corner_extra_amt +
            `', land_for='` +
            formData.land_for +
            `', property_type='` +
            formData.property_type +
            `', lat='` +
            formData.lat +
            `', lng='` +
            formData.lng +
            `', near_by_place='` +
            formData.near_by_place +
            `', home_amenities='` +
            formData.homeamenities +
            `', img_arr='` +
            img_arr +
            `',status='`+
            formData.status +
            `' 
            where id=` +
            formData.id;
        }
        console.log(qry);
        var result = await connection.query(qry);
        
        if (result != null) {
          resp.status = "success";
          resp.message = "Successfully saved!";
          return resolve(resp);
        } else {
          resp.status = "fail";
          resp.message = "Authentication failed!";
          return reject(resp);
        }
      } catch (error) {
        console.error(error);
        console.log(error.code);
        resp.status = "fail";
        resp.message = "Server error!";
        resp.error = error;
        return reject(resp);
      } finally {
        if (connection && connection.end) await connection.end();
      }
    });
  },
  getProperties: async function (flag) {
    return new Promise(async (resolve, reject) => {
      try {
        var connection = await getDbConnection();
        var qry = `
                SELECT p.*,l.name location_name, a.name area_name, pt.id property_type, pt.name property_type_name  FROM mitraestate.properties p 
                left join locations l on l.id = p.location
                left join areas a on a.id = p.area
                left join property_types pt on pt.id = p.property_type
                `;
                if(flag){
                  qry += ` where p.status='ACTIVE'`;
                }
        console.log(qry);
        var result = await connection.query(qry);
        return resolve(result);
      } catch (error) {
        console.error(error);
        console.log(error.code);
        return reject(error);
      } finally {
        if (connection && connection.end) await connection.end();
      }
    });
  },

  saveAboutUs: async function (formData) {
    return new Promise(async (resolve, reject) => {
      let resp = { status: "success" };
      try {
        var connection = await getDbConnection();
        var qry =
          `
                    insert into about_us(description, ind, status) 
                    values('` +
          formData.description +
          `','` +
          formData.ind +
          `','` +
          formData.status +
          `')
                `;
        if (formData.id != 0) {
          qry =
            `update about_us set description='` +
            formData.description +
            `', ind='` +
            formData.ind +
            `', status='` +
            formData.status +
            `' where id=` +
            formData.id;
        }
        console.log(qry);
        var result = await connection.query(qry);
        if (result != null) {
          resp.status = "success";
          resp.message = "Successfully saved!";
          return resolve(resp);
        } else {
          resp.status = "fail";
          resp.message = "Authentication failed!";
          return reject(resp);
        }
      } catch (error) {
        console.error(error);
        console.log(error.code);
        resp.status = "fail";
        resp.message = "Server error!";
        resp.error = error;
        return reject(resp);
      } finally {
        if (connection && connection.end) await connection.end();
      }
    });
  },
  getAboutUs: async function (flag) {
    return new Promise(async (resolve, reject) => {
      try {
        var connection = await getDbConnection();
        var qry = `
            select
            id, description, ind, status
            from about_us
            `;
            if(flag){
              qry += ` where status='ACTIVE'`;
            }
        console.log(qry);
        var result = await connection.query(qry);
        return resolve(result);
      } catch (error) {
        console.error(error);
        console.log(error.code);
        return reject(error);
      } finally {
        if (connection && connection.end) await connection.end();
      }
    });
  },

  getPropertiesList: async function (propertyType, locations, areas,flag) {
    return new Promise(async (resolve, reject) => {
      try {
        var connection = await getDbConnection();
        var qry = `
                  SELECT p.*,l.name location_name, a.name area_name, pt.name property_type, pt.id property_type_id  FROM mitraestate.properties p 
                  left join locations l on l.id = p.location
                  left join areas a on a.id = p.area
                  left join property_types pt on pt.id = p.property_type
                  where property_type = '${propertyType}' and location = '${locations}' and area = '${areas}'
                `;
                if(flag){
                  qry += ` and p.status='ACTIVE'`;
                }
        console.log(qry);
        var result = await connection.query(qry);
        return resolve(result);
      } catch (error) {
        console.error(error);
        console.log(error.code);
        return reject(error);
      } finally {
        if (connection && connection.end) await connection.end();
      }
    });
  },
  getPropertiesListByLocation: async function (locations,flag) {
    return new Promise(async (resolve, reject) => {
      try {
        var connection = await getDbConnection();
        var qry = `
                  SELECT p.*,l.name location_name, a.name area_name, pt.name property_type, pt.id property_type_id  FROM mitraestate.properties p 
                  left join locations l on l.id = p.location
                  left join areas a on a.id = p.area
                  left join property_types pt on pt.id = p.property_type
                  where  location = '${locations}' 
                `;
                if(flag){
                  qry += ` and p.status='ACTIVE'`;
                }
        console.log(qry);
        var result = await connection.query(qry);
        return resolve(result);
      } catch (error) {
        console.error(error);
        console.log(error.code);
        return reject(error);
      } finally {
        if (connection && connection.end) await connection.end();
      }
    });
  },
  getPropertiesById: async function (propertyId) {
    return new Promise(async (resolve, reject) => {
      try {
        var connection = await getDbConnection();
        var qry = `
                  SELECT p.*,l.name location_name, a.name area_name, pt.name property_type, pt.id property_type_id  FROM mitraestate.properties p 
                  left join locations l on l.id = p.location
                  left join areas a on a.id = p.area
                  left join property_types pt on pt.id = p.property_type
                  where p.id = '${propertyId}'
                `;
        console.log(qry);
        var result = await connection.query(qry);
        return resolve(result[0]);
      } catch (error) {
        console.error(error);
        console.log(error.code);
        return reject(error);
      } finally {
        if (connection && connection.end) await connection.end();
      }
    });
  },
  getLatestPropertiesList: async function () {
    return new Promise(async (resolve, reject) => {
      try {
        var connection = await getDbConnection();
        var qry = `
                  SELECT p.*,l.name location_name, a.name area_name, pt.name property_type, pt.id property_type_id  FROM mitraestate.properties p 
                  left join locations l on l.id = p.location
                  left join areas a on a.id = p.area
                  left join property_types pt on pt.id = p.property_type
                  where p.status='ACTIVE' order by p.created_date desc limit 10
                `;
               
        console.log(qry);
        var result = await connection.query(qry);
        return resolve(result);
      } catch (error) {
        console.error(error);
        console.log(error.code);
        return reject(error);
      } finally {
        if (connection && connection.end) await connection.end();
      }
    });
  },
};
