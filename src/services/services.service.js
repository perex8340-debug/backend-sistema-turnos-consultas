const ServicesRepository = require('../repositories/services.repository');

const notFoundError = (message) => {
  const error = new Error(message);
  error.status = 404;
  return error;
};

const SORT_FIELDS = ['name', 'price', 'duration'];

class ServicesService {
  async getServices(query = {}) {
    const { category, available, sortBy, order, page, limit } = query;

    const filter = {};
    if (category) filter.category = category;
    if (available === 'true' || available === 'false') {
      filter.available = available === 'true';
    }

    const sort = {};
    const sortField = SORT_FIELDS.includes(sortBy) ? sortBy : 'name';
    sort[sortField] = order === 'desc' ? -1 : 1;

    const currentPage = Math.max(parseInt(page, 10) || 1, 1);
    const currentLimit = Math.max(parseInt(limit, 10) || 10, 1);

    const { docs, totalDocs } = await ServicesRepository.getAll({
      filter,
      sort,
      page: currentPage,
      limit: currentLimit,
    });

    const totalPages = Math.ceil(totalDocs / currentLimit);

    return {
      status: 'success',
      payload: docs,
      totalPages,
      prevPage: currentPage > 1 ? currentPage - 1 : null,
      page: currentPage,
      hasPrevPage: currentPage > 1,
      nextPage: currentPage < totalPages ? currentPage + 1 : null,
      hasNextPage: currentPage < totalPages,
      limit: currentLimit,
      totalDocs,
    };
  }

  async getServiceById(id) {
    const service = await ServicesRepository.getById(id);
    if (!service) throw notFoundError('Servicio no encontrado');
    return service;
  }

  async createService(data) {
    return ServicesRepository.create(data);
  }

  async updateService(id, data) {
    const updatedService = await ServicesRepository.update(id, data);
    if (!updatedService) throw notFoundError('Servicio no encontrado');
    return updatedService;
  }

  async deleteService(id) {
    const deletedService = await ServicesRepository.delete(id);
    if (!deletedService) throw notFoundError('Servicio no encontrado');
    return deletedService;
  }
}

module.exports = new ServicesService();
