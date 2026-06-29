const BaseRepository = require('./base.repository');
const { Usuario } = require('../models');
const { Op } = require('sequelize');

class UsuarioRepository extends BaseRepository {
  constructor() {
    super(Usuario);
  }

  async findByEmail(email) {
    return this.model.findOne({
      where: { email },
      include: ['rol'],
    });
  }

  async getPermissions(userId) {
    const user = await this.model.findByPk(userId, {
      include: [
        {
          association: 'rol',
          include: ['permisos'],
        },
        'permisosEspeciales',
      ],
    });

    if (!user) return [];

    const rolePermissions = (user.rol?.permisos || []).map((p) => p.codigo);
    const specialPermissions = (user.permisosEspeciales || []).map((p) => p.codigo);

    return [...new Set([...rolePermissions, ...specialPermissions])];
  }

  async updateLastLogin(userId) {
    return this.model.update(
      { ultimo_acceso: new Date() },
      { where: { id: userId } },
    );
  }

  async incrementFailedAttempts(userId) {
    return this.model.increment('intentos_fallidos', {
      by: 1,
      where: { id: userId },
    });
  }
}

module.exports = UsuarioRepository;
