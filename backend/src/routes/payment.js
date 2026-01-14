const razorpay = require('razorpay');
const razorpayInstance = new razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET
});

app.post('/api/payment/create', (req, res) => {
  const options = {
    amount: req.body.amount * 100,
    currency: 'INR',
    receipt: `receipt#${Date.now()}`
  };
  razorpayInstance.orders.create(options, (err, order) => {
    res.json(order);
  });
});
