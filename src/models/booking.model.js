const { Schema, model } = require('mongoose');

const bookingSchema = new Schema({
  user: { type: String, required: true },
  email: { type: String, default: '' },
  date: { type: String, required: true },
  time: { type: String, required: true },
  status: { type: String, default: 'pendiente' },
  services: [
    {
      service: { type: Schema.Types.ObjectId, ref: 'Service', required: true },
      quantity: { type: Number, default: 1 },
    },
  ],
});

module.exports = model('Booking', bookingSchema);
