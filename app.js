const dns = require('dns');
// Set DNS servers if the local resolver is 127.0.0.1/localhost to avoid querySrv ECONNREFUSED on Windows
if (dns.getServers().includes('127.0.0.1') || dns.getServers().includes('::1') || dns.getServers().length === 0) {
  dns.setServers(['8.8.8.8', '1.1.1.1']);
}



require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();


const mongoose = require('mongoose');
// const bodyParser = require('body-parser');
// const fileUpload = require('express-fileUpload');

const connectWithDatabase = async()=>{
    try{
        await mongoose.connect(process.env.MONGODB_URL);
        console.log('Connected with database');
    }
    catch(err)
    {
        console.log('Something is wrong...');
        console.log(err);
    }
}

connectWithDatabase();


module.exports = app