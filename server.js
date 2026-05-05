const express = require('express');

const app = express();

const cors = require('cors');
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
//app.use(express.urlencoded());

const uri = 'mongodb+srv://inethrika:1qaz2wsx@cluster0.rp5yq4p.mongodb.net/?appName=Cluster0';

const port = 3006;
const host = 'localhost';

const mongoose = require('mongoose');

const connect = async () => {
    try{
        await mongoose.connect(uri);
        console.log('connected to mongoose db');
    }
    catch(error){
        console.log('mongodb error', error);
    }
};

connect();

const server = app.listen( port, host, () => {
    console.log(`Node server is listning to port ${server.address().port}`);
});

const router = require('./router');

app.use('/api', router);