const express = require('express');
const mongoose = require('mongoose');

//require routes
const userRoute = require('./routes/userRoute');
const categoryRoute = require('./routes/categoryRoute');
const supplierRoute = require('./routes/supplierRoute');
const saleRoute = require('./routes/saleRoute');
const counterRoute = require('./routes/counterRoute'); 
const purchaseRoute = require('./routes/purchaseRoute');
const productRoute = require('./routes/productRoute');
const uploadRoute = require('./routes/uploadRoute');
const authRoute = require('./routes/authRoute');
const reportRoute = require('./routes/reportRoute');
const app = express();

require('dotenv').config()

const port = process.env.PORT || 3000;
const mongoURI = process.env.MONGODB_URI; // mongo_uri from .env
//use cross origin resource sharing
const cors = require('cors');
const {protect} = require('./middleware/auth')
app.use(express.json());
app.use(cors());

app.use('/api/auth',authRoute);

app.use(protect)


//register routes
app.use('/api/users', userRoute);
app.use('/api/categories',categoryRoute);
app.use('/api/suppliers',supplierRoute);
app.use('/api/sales',saleRoute);
app.use('/api/counters', counterRoute); // Register the counter route
app.use('/api/purchases', purchaseRoute); // Register the purchase route
app.use('/api/products', productRoute); // Register the product route
app.use('/api/uploads', uploadRoute); // Register the upload route
app.use('/api/reports', reportRoute); // Register the report route

app.get('/', (req, res) => {
  res.send('Welcome to the API');
});

mongoose.connect(mongoURI)
  .then(() => console.log('Connected!'));
  
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});