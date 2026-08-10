const ServicesService = require('../services/services.service');
const { getIO } = require('../socket/io.config');

const getServices = async (req, res) => {
  try {
    res.status(200).json(await ServicesService.getServices(req.query));
  } catch (error) {
    res.status(error.status || 500).json({ error: error.message });
  }
};

const getServiceById = async (req, res) => {
  try {
    res.status(200).json(await ServicesService.getServiceById(req.params.sid));
  } catch (error) {
    res.status(error.status || 500).json({ error: error.message });
  }
};

const createService = async (req, res) => {
  try {
    const newService = await ServicesService.createService(req.body);

    const io = getIO();
    if (io) io.emit('newService', newService);

    res.status(201).json(newService);
  } catch (error) {
    res.status(error.status || 500).json({ error: error.message });
  }
};

const updateService = async (req, res) => {
  try {
    const updatedService = await ServicesService.updateService(req.params.sid, req.body);
    res.status(200).json(updatedService);
  } catch (error) {
    res.status(error.status || 500).json({ error: error.message });
  }
};

const deleteService = async (req, res) => {
  try {
    const deletedService = await ServicesService.deleteService(req.params.sid);
    res.status(200).json(deletedService);
  } catch (error) {
    res.status(error.status || 500).json({ error: error.message });
  }
};

module.exports = {
  getServices,
  getServiceById,
  createService,
  updateService,
  deleteService,
};
