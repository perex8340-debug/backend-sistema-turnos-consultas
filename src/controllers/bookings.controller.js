const BookingsService = require('../services/bookings.service');

const createBooking = async (req, res) => {
  try {
    const { user, email, date, time } = req.body;
    const newBooking = await BookingsService.createBooking({ user, email, date, time });
    res.status(201).json(newBooking);
  } catch (error) {
    res.status(error.status || 500).json({ error: error.message });
  }
};

const getBookingById = async (req, res) => {
  try {
    res.status(200).json(await BookingsService.getBookingById(req.params.bid));
  } catch (error) {
    res.status(error.status || 500).json({ error: error.message });
  }
};

const addServiceToBooking = async (req, res) => {
  try {
    const booking = await BookingsService.addServiceToBooking(
      req.params.bid,
      req.params.sid
    );
    res.status(200).json(booking);
  } catch (error) {
    res.status(error.status || 500).json({ error: error.message });
  }
};

module.exports = {
  createBooking,
  getBookingById,
  addServiceToBooking,
};
