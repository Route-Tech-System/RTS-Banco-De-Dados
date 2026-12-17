import { Router } from 'express';
import { autenticar, autorizarTipo } from '../middlewares/autenticar.js';
import { validar } from '../middlewares/validar.js';
import { validarId } from '../middlewares/validarId.js';
import { reservaSchema, atualizarStatusReservaSchema } from '../schemas/reserva.schema.js';
import {
  listarReservas,
  buscarReserva,
  cadastrarReserva,
  atualizarStatusReserva,
  excluirReserva
} from '../controllers/reserva.controller.js';

const router = Router();

// ======================================
// ROTAS DE RESERVAS
// ======================================

// Gestor e motorista podem consultar
router.get('/', autenticar, autorizarTipo('gestor', 'motorista'), listarReservas);
router.get('/:id', autenticar, autorizarTipo('gestor', 'motorista'), validarId, buscarReserva);

// Gestor e motorista podem solicitar reserva
router.post('/', autenticar, autorizarTipo('gestor', 'motorista'), validar(reservaSchema), cadastrarReserva);

// Somente gestor pode aprovar ou recusar
router.patch('/:id/status', autenticar, autorizarTipo('gestor'), validarId, validar(atualizarStatusReservaSchema), atualizarStatusReserva);

// Somente gestor pode excluir
router.delete('/:id', autenticar, autorizarTipo('gestor'), validarId, excluirReserva);

export default router;