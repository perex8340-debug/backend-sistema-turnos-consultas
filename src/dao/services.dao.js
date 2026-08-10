const mongoose = require('mongoose');
const Service = require('../models/service.model');

class ServicesDAO {
  async getAll({ filter = {}, sort = {}, page = 1, limit = 10 } = {}) {
    const [docs, totalDocs] = await Promise.all([
      Service.find(filter)
        .sort(sort)
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),
      Service.countDocuments(filter),
    ]);
    return { docs, totalDocs };
  }

  async getById(id) {
    if (!mongoose.isValidObjectId(id)) return null;
    return Service.findById(id).lean();
  }

  async create(data) {
    const newService = await Service.create(data);
    return newService.toObject();
  }

  async update(id, data) {
    if (!mongoose.isValidObjectId(id)) return null;
    return Service.findByIdAndUpdate(id, data, { new: true }).lean();
  }

  async delete(id) {
    if (!mongoose.isValidObjectId(id)) return null;
    return Service.findByIdAndDelete(id).lean();
  }
}

module.exports = new ServicesDAO();
