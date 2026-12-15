
import prisma from '../lib/prisma.js';

// ======================================
// LISTAR RESERVAS
// ======================================

export async function listarReservas(req, res) {
  try {
    const reservas = await prisma.reserva.findMany({
      include: {
        motorista: {
          select: {
            id: true,
            nome: true,
            email: true
          }
        },
        veiculo: true
      },
      orderBy: {
        inicio: 'desc'
      }
    });

    return res.status(200).json(reservas);
  } catch (erro) {
    console.error('Erro ao listar reservas:', erro);
    return res.status(500).json({
      erro: 'Erro ao listar reservas.'
    });
  }
}

// ======================================
// BUSCAR RESERVA POR ID
// ======================================

export async function buscarReserva(req, res) {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ erro: 'ID inválido.' });
    }

    const reserva = await prisma.reserva.findUnique({
      where: { id },
      include: {
        motorista: true,
        veiculo: true
      }
    });

    if (!reserva) {
      return res.status(404).json({
        erro: 'Reserva não encontrada.'
      });
    }

    return res.status(200).json(reserva);
  } catch (erro) {
    console.error('Erro ao buscar reserva:', erro);
    return res.status(500).json({
      erro: 'Erro ao buscar reserva.'
    });
  }
}

// ======================================
// CADASTRAR RESERVA
// ======================================

export async function cadastrarReserva(req, res) {
  try {
    const {
      motoristaId,
      veiculoId,
      inicio,
      fim,
      destino,
      finalidade,
      prioridade
    } = req.body;

    if (!motoristaId || !veiculoId || !inicio || !fim) {
      return res.status(400).json({
        erro: 'Informe motorista, veículo, início e fim da reserva.'
      });
    }

    const dataInicio = new Date(inicio);
    const dataFim = new Date(fim);

    if (
      Number.isNaN(dataInicio.getTime()) ||
      Number.isNaN(dataFim.getTime()) ||
      dataFim <= dataInicio
    ) {
      return res.status(400).json({
        erro: 'O período da reserva é inválido.'
      });
    }

    const idMotorista = Number(motoristaId);
    const idVeiculo = Number(veiculoId);

    const [motorista, veiculo] = await Promise.all([
      prisma.motorista.findUnique({ where: { id: idMotorista } }),
      prisma.veiculo.findUnique({ where: { id: idVeiculo } })
    ]);

    if (!motorista || !motorista.ativo) {
      return res.status(404).json({
        erro: 'Motorista não encontrado ou inativo.'
      });
    }

    if (!veiculo) {
      return res.status(404).json({
        erro: 'Veículo não encontrado.'
      });
    }

    if (veiculo.status !== 'disponivel') {
      return res.status(409).json({
        erro: 'Este veículo não está disponível para reserva.'
      });
    }

    // Verifica se já existe reserva no mesmo período.
    const conflito = await prisma.reserva.findFirst({
      where: {
        veiculoId: idVeiculo,
        status: {
          not: 'recusado'
        },
        inicio: {
          lt: dataFim
        },
        fim: {
          gt: dataInicio
        }
      }
    });

    if (conflito) {
      return res.status(409).json({
        erro: 'Este veículo já possui uma reserva nesse período.'
      });
    }

    const reserva = await prisma.reserva.create({
      data: {
        motoristaId: idMotorista,
        veiculoId: idVeiculo,
        inicio: dataInicio,
        fim: dataFim,
        destino: destino || null,
        finalidade: finalidade || null,
        prioridade: prioridade || null,
        status: 'pendente'
      },
      include: {
        motorista: {
          select: {
            id: true,
            nome: true
          }
        },
        veiculo: true
      }
    });

    return res.status(201).json({
      mensagem: 'Reserva solicitada com sucesso!',
      reserva
    });
  } catch (erro) {
    console.error('Erro ao cadastrar reserva:', erro);
    return res.status(500).json({
      erro: 'Erro ao cadastrar reserva.'
    });
  }
}

// ======================================
// ATUALIZAR STATUS DA RESERVA
// ======================================

export async function atualizarStatusReserva(req, res) {
  try {
    const id = Number(req.params.id);
    const { status, motivoRecusa } = req.body;

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ erro: 'ID inválido.' });
    }

    if (!['pendente', 'aprovado', 'recusado'].includes(status)) {
      return res.status(400).json({
        erro: 'Status de reserva inválido.'
      });
    }

    if (status === 'recusado' && !motivoRecusa) {
      return res.status(400).json({
        erro: 'Informe o motivo da recusa.'
      });
    }

    const reserva = await prisma.reserva.update({
      where: { id },
      data: {
        status,
        motivoRecusa: status === 'recusado' ? motivoRecusa : null
      }
    });

    return res.status(200).json({
      mensagem: 'Status da reserva atualizado!',
      reserva
    });
  } catch (erro) {
    console.error('Erro ao atualizar reserva:', erro);

    if (erro.code === 'P2025') {
      return res.status(404).json({
        erro: 'Reserva não encontrada.'
      });
    }

    return res.status(500).json({
      erro: 'Erro ao atualizar reserva.'
    });
  }
}

// ======================================
// EXCLUIR RESERVA
// ======================================

export async function excluirReserva(req, res) {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ erro: 'ID inválido.' });
    }

    await prisma.reserva.delete({
      where: { id }
    });

    return res.status(200).json({
      mensagem: 'Reserva removida com sucesso!'
    });
  } catch (erro) {
    console.error('Erro ao excluir reserva:', erro);

    if (erro.code === 'P2025') {
      return res.status(404).json({
        erro: 'Reserva não encontrada.'
      });
    }

    return res.status(500).json({
      erro: 'Erro ao excluir reserva.'
    });
  }
}
