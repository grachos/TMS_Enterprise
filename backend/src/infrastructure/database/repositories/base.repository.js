const { sequelize } = require('../../../config/database');
const { NotFoundError } = require('../../../shared/errors/AppError');
const { logger } = require('../../../shared/logger');

class BaseRepository {
  constructor(model) {
    this.model = model;
  }

  async findById(id, options = {}) {
    const record = await this.model.findByPk(id, {
      ...options,
      rejectOnEmpty: false,
    });

    if (!record && options.required !== false) {
      throw new NotFoundError(this.model.name);
    }

    return record;
  }

  async findAll(options = {}) {
    const result = await this.model.findAndCountAll({
      where: { deletedAt: null, ...options.where },
      order: [['createdAt', 'DESC'], ...(options.order || [])],
      limit: options.limit || 100,
      offset: options.offset || 0,
      include: options.include || [],
      attributes: options.attributes,
      ...options,
    });

    return {
      data: result.rows,
      meta: {
        total: result.count,
        limit: options.limit || 100,
        offset: options.offset || 0,
        page: options.page || 1,
      },
    };
  }

  async findAllWithoutPagination(options = {}) {
    return this.model.findAll({
      where: { deletedAt: null, ...options.where },
      order: options.order || [['createdAt', 'DESC']],
      include: options.include || [],
      attributes: options.attributes,
    });
  }

  async create(data, options = {}) {
    const record = await this.model.create(data, options);

    logger.debug(`${this.model.name} created: ${record.id}`);

    return record;
  }

  async createBulk(dataArray, options = {}) {
    const records = await this.model.bulkCreate(dataArray, {
      validate: true,
      individualHooks: true,
      ...options,
    });

    logger.debug(`${this.model.name} bulk created: ${records.length} records`);

    return records;
  }

  async update(id, data, options = {}) {
    const record = await this.findById(id);

    const updatedRecord = await record.update(data, options);

    logger.debug(`${this.model.name} updated: ${id}`);

    return updatedRecord;
  }

  async delete(id, options = {}) {
    const record = await this.findById(id);

    if (options.soft !== false) {
      await record.update({ deletedAt: new Date() }, { silent: true });
      logger.debug(`${this.model.name} soft deleted: ${id}`);
    } else {
      await record.destroy(options);
      logger.debug(`${this.model.name} hard deleted: ${id}`);
    }

    return true;
  }

  async restore(id) {
    const record = await this.model.findByPk(id, { paranoid: false });

    if (!record) {
      throw new NotFoundError(this.model.name);
    }

    await record.restore();
    logger.debug(`${this.model.name} restored: ${id}`);

    return record;
  }

  async count(where = {}) {
    return this.model.count({
      where: { deletedAt: null, ...where },
    });
  }

  async exists(where) {
    const count = await this.model.count({
      where: { deletedAt: null, ...where },
    });
    return count > 0;
  }

  async findOrCreate(where, defaults = {}) {
    const [record, created] = await this.model.findOrCreate({
      where,
      defaults,
    });

    return { record, created };
  }

  async upsert(data, options = {}) {
    const [record, created] = await this.model.upsert(data, options);
    return { record, created };
  }

  async rawQuery(query, replacements = {}) {
    const [results] = await sequelize.query(query, {
      replacements,
      type: sequelize.QueryTypes.SELECT,
    });
    return results;
  }
}

module.exports = BaseRepository;
