const { NotFoundError } = require('../../shared/errors/AppError');

class BaseService {
  constructor(modelName) {
    this.modelName = modelName;
  }

  getModel() {
    const models = require('../../infrastructure/database/models');
    return models[this.modelName];
  }

  async findById(id, options = {}) {
    const model = this.getModel();
    const record = await model.findByPk(id, {
      include: options.include || [],
      attributes: options.attributes,
    });
    if (!record) throw new NotFoundError(this.modelName);
    return record;
  }

  async findAll(filters = {}) {
    const model = this.getModel();
    const page = parseInt(filters.page, 10) || 1;
    const limit = parseInt(filters.limit, 10) || 10;
    const offset = (page - 1) * limit;

    const where = { deletedAt: null };
    if (filters.agencia_id) where.agencia_id = filters.agencia_id;
    if (filters.activo !== undefined) where.activo = filters.activo;

    const { rows, count } = await model.findAndCountAll({
      where,
      include: filters.include || [],
      order: [['created_at', 'DESC']],
      limit,
      offset,
    });

    return {
      data: rows,
      meta: {
        total: count,
        page,
        limit,
        pages: Math.ceil(count / limit),
      },
    };
  }

  async create(data) {
    const model = this.getModel();
    return model.create(data);
  }

  async update(id, data) {
    const record = await this.findById(id);
    return record.update(data);
  }

  async delete(id) {
    const record = await this.findById(id);
    await record.destroy();
    return { message: 'Registro eliminado' };
  }
}

module.exports = BaseService;
