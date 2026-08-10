const { Router } = require('express');
const controller = require('../controllers/bookings.controller');
const validate = require('../middlewares/validate.middleware');
const {
  createBookingSchema,
  addServiceParamsSchema,
} = require('../validations/bookings.validation');

const router = Router();

router.post('/', validate(createBookingSchema), controller.createBooking);
router.get('/:bid', controller.getBookingById);
router.post(
  '/:bid/services/:sid',
  validate(addServiceParamsSchema, 'params'),
  controller.addServiceToBooking
);

module.exports = router;
