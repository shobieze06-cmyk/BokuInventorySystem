const express =  require('express');
const app = express();

const dotenv = require ('dotenv');

const productRoute = require('./Routes/ProductRoute');
const userRoute = require('./Routes/UserRoutes');

dotenv.config(); //load environment variables from .env file

app.use(express.json()); // middleware to parse json bodies


app.use('/products', productRoute);
app.use('/users', userRoute);


const connectDB = require('./config/databaseConfig');
connectDB(); // connect to MongoDB


app.listen(process.env.PORT, ()  => {
    console.log(`Server is running on port ${process.env.PORT}`);
});
