import express from "express";
import cors from "cors";
import { veiculoSchema } from "./schemas/veiculo.schema.js";
import { motoristaSchema } from './schemas/motorista.schema.js';
import { gestorSchema } from './schemas/gestor.schema.js';
import { reservaSchema } from './schemas/reserva.schema.js';
import { manutencaoSchema } from './schemas/manutencao.schema.js';
import { atualizarVeiculoSchema } from './schemas/veiculo.schema.js';
import { atualizarMotoristaSchema } from './schemas/motorista.schema.js';
import { atualizarGestorSchema } from './schemas/gestor.schema.js';
import authRoutes from '../routes/auth.routes.js';
import { validar } from "./middlewares/validar.js";
import {
  listarVeiculos,
  buscarVeiculo,
  cadastrarVeiculo,
  atualizarVeiculo,
  excluirVeiculo
} from './controllers/veiculo.controller.js';
import {
  listarManutencoes,
  cadastrarManutencao,
  buscarRevisaoVeiculo,
  buscarSituacaoVeiculo
} from './controllers/manutencao.controller.js';
import {
  listarMotoristas,
  buscarMotorista,
  cadastrarMotorista,
  atualizarMotorista,
  excluirMotorista
} from './controllers/motorista.controller.js';
import {
  listarReservas,
  buscarReserva,
  cadastrarReserva,
  atualizarStatusReserva,
  excluirReserva
} from './controllers/reserva.controller.js';
import {
  listarNotificacoes
} from './controllers/notificacao.controller.js';
import { buscarDashboard } from './controllers/dashboard.controller.js';
import {
  listarGestores,
  buscarGestor,
  cadastrarGestor,
  atualizarGestor,
  excluirGestor,
} from './controllers/gestor.controller.js';
import {
  loginGestor,
  loginMotorista
} from '../src/controllers/auth.controller.js';
import {
  autenticar,
  autorizarTipo,
} from './middlewares/autenticar.js';

const app = express();
app.use(cors());
app.use(express.json());
app.use('/auth', authRoutes);


// ======================================
// ROTAS DE RESERVAS
// ======================================

// Gestor e motorista podem consultar
app.get('/reservas', autenticar, autorizarTipo('gestor', 'motorista'), listarReservas);

app.get('/reservas/:id', autenticar, autorizarTipo('gestor', 'motorista'), buscarReserva);

// Gestor e motorista podem solicitar reserva
app.post(
  '/reservas',
  autenticar,
  autorizarTipo('gestor', 'motorista'),
  validar(reservaSchema),
  cadastrarReserva
);

// Somente gestor pode aprovar ou recusar
app.patch('/reservas/:id/status', autenticar, autorizarTipo('gestor'), atualizarStatusReserva);

// Somente gestor pode excluir
app.delete('/reservas/:id', autenticar, autorizarTipo('gestor'), excluirReserva);


// ======================================
// ROTAS DE VEÍCULOS
// ======================================

// Ambos podem consultar
app.get('/veiculos', autenticar, autorizarTipo('gestor', 'motorista'), listarVeiculos);

app.get('/veiculos/:id', autenticar, autorizarTipo('gestor', 'motorista'), buscarVeiculo);

// Somente gestor pode cadastrar, editar e excluir
app.post('/veiculos', autenticar, autorizarTipo('gestor'), validar(veiculoSchema), cadastrarVeiculo);

app.put(
  '/veiculos/:id',
  autenticar,
  autorizarTipo('gestor'),
  validar(atualizarVeiculoSchema),
  atualizarVeiculo
);

app.delete('/veiculos/:id', autenticar, autorizarTipo('gestor'), excluirVeiculo);


// ======================================
// ROTAS DE MANUTENÇÃO
// ======================================

// Ambos podem consultar
app.get('/manutencoes', autenticar, autorizarTipo('gestor', 'motorista'), listarManutencoes);

app.get('/veiculos/:id/revisao', autenticar, autorizarTipo('gestor', 'motorista'), buscarRevisaoVeiculo);

app.get('/veiculos/:id/situacao', autenticar, autorizarTipo('gestor', 'motorista'), buscarSituacaoVeiculo);

// Somente gestor pode registrar manutenção
app.post(
  '/manutencoes',
  autenticar,
  autorizarTipo('gestor'),
  validar(manutencaoSchema),
  cadastrarManutencao
);

// ======================================
// ROTAS DE MOTORISTAS
// ======================================

// Somente gestor pode gerenciar motoristas
app.get('/motoristas', autenticar, autorizarTipo('gestor'), listarMotoristas);

app.get('/motoristas/:id', autenticar, autorizarTipo('gestor'), buscarMotorista);

app.post(
  '/motoristas',
  autenticar,
  autorizarTipo('gestor'),
  validar(motoristaSchema),
  cadastrarMotorista
);

app.put(
  '/motoristas/:id',
  autenticar,
  autorizarTipo('gestor'),
  validar(atualizarMotoristaSchema),
  atualizarMotorista
);

app.delete('/motoristas/:id', autenticar, autorizarTipo('gestor'), excluirMotorista);


// ======================================
// ROTAS DE GESTORES
// ======================================

// Somente gestor autenticado
app.get('/gestores', autenticar, autorizarTipo('gestor'), listarGestores);

app.get('/gestores/:id', autenticar, autorizarTipo('gestor'), buscarGestor);

app.post(
  '/gestores',
  autenticar,
  autorizarTipo('gestor'),
  validar(gestorSchema),
  cadastrarGestor
);

app.put(
  '/gestores/:id',
  autenticar,
  autorizarTipo('gestor'),
  validar(atualizarGestorSchema),
  atualizarGestor
);

app.delete('/gestores/:id', autenticar, autorizarTipo('gestor'), excluirGestor);


// ======================================
// ROTAS DE AUTENTICAÇÃO
// ======================================

// Login continua público
app.post('/auth/gestor/login', loginGestor);

app.post('/auth/motorista/login', loginMotorista);


// ======================================
// ROTAS DE NOTIFICAÇÕES
// ======================================

app.get('/notificacoes', autenticar, autorizarTipo('gestor', 'motorista'), listarNotificacoes);


// ======================================
// ROTA DO DASHBOARD
// ======================================

app.get('/dashboard', autenticar, autorizarTipo('gestor'), buscarDashboard);


app.listen(3000, () => {
    console.log('Servidor rodando na porta 3000');
});