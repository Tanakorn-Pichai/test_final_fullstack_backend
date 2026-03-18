const express= require('express');
const app = express(); 
const port = process.env.PORT || 3000;
app.use(express.json());

app.get("/", (req, res) => {
    res.send(`
    Hallo 
  `);});

app.use('/customers', require('./Routes/customerRoutes'));
app.use('/bag', require('./Routes/bagRoutes'));
app.use('/orders', require('./Routes/orderRoutes'));
app.use('/orderdetails', require('./Routes/orderDetailRoutes'));

app.listen(port, () => {
 console.log(`Server running at http://localhost:${port}`);
});

