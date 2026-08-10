const { Router } = require('express');
const controller = require('../controllers/services.controller');
const validate = require('../middlewares/validate.middleware');
const {
  createServiceSchema,
  updateServiceSchema,
} = require('../validations/services.validation');

const router = Router();

router.get('/', controller.getServices);
router.get('/:sid', controller.getServiceById);
router.post('/', validate(createServiceSchema), controller.createService);
router.put('/:sid', validate(updateServiceSchema), controller.updateService);
router.delete('/:sid', controller.deleteService);

module.exports = router;
