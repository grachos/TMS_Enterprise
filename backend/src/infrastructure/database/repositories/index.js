const BaseRepository = require('./base.repository');
const UsuarioRepository = require('./usuario.repository');

module.exports = {
  BaseRepository,
  usuarioRepository: new UsuarioRepository(),
};
