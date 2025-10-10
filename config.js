const fs = require('fs');
if (fs.existsSync('config.env')) require('dotenv').config({ path: './config.env' });
function convertToBool(text, fault = 'true') {
    return text === fault ? true : false;
}


module.exports = {

SESSION_ID: process.env.SESSION_ID === undefined ? 'PUT SESSION ID HERE' : process.env.SESSION_ID, 
PORT: process.env.PORT === undefined ? 'U0w7WAcIrOLcNDpl0iunJ5P4HAfbv93RiB8T' : process.env.PORT,    
SESSION_NAME: process.env.SESSION_NAME === undefined ? 'subasinimanoja-max' : process.env.SESSION_NAME, 

};

