
import prisma from '../lib/prisma.js';

// ======================================
// LISTAR VEÍCULOS
// GET /veiculos
// ======================================

export async function listarVeiculos(req, res) {
  try {
    const { status } = req.query;

    const veiculos = await prisma.veiculo.findMany({
      where: status ? { status } : undefined
    });

    return res.status(200).json(veiculos);

  } catch (erro) {
    console.error('Erro ao listar veículos:', erro);

    return res.status(500).json({
      erro: 'Erro ao listar veículos.'
    });
  }
}

// ======================================
// BUSCAR VEÍCULO POR ID
// GET /veiculos/:id
// ======================================

export async function buscarVeiculo(req, res) {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        erro: 'ID inválido.'
      });
    }

    const veiculo = await prisma.veiculo.findUnique({
      where: { id }
    });

    if (!veiculo) {
      return res.status(404).json({
        erro: 'Veículo não encontrado.'
      });
    }

    return res.status(200).json(veiculo);

  } catch (erro) {
    console.error('Erro ao buscar veículo:', erro);

    return res.status(500).json({
      erro: 'Erro ao buscar veículo.'
    });
  }
}

// ======================================
// CADASTRAR VEÍCULO
// POST /veiculos
// ======================================

export async function cadastrarVeiculo(req, res) {
  try {
    const {
      marca,
      modelo,
      placa,
      ano,
      combustivel,
      status,
      quilometragem
    } = req.body;

    const veiculo = await prisma.veiculo.create({
      data: {
        marca,
        modelo,
        placa: placa.toUpperCase(),
        ano,
        combustivel,
        status,
        quilometragem: quilometragem ?? 0
      }
    });

    return res.status(201).json({
      mensagem: 'Veículo cadastrado com sucesso!',
      veiculo
    });

  } catch (erro) {
    console.error('Erro ao cadastrar veículo:', erro);

    if (erro.code === 'P2002') {
      return res.status(409).json({
        erro: 'Já existe um veículo com essa placa.'
      });
    }

    return res.status(500).json({
      erro: 'Erro ao cadastrar veículo.'
    });
  }
}

// ======================================
// ATUALIZAR VEÍCULO
// PUT /veiculos/:id
// ======================================


export async function atualizarVeiculo(req, res) {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        erro: 'ID inválido.'
      });
    }

    // Copia somente os campos enviados na requisição
    const dadosAtualizacao = { ...req.body };

    // Converte a placa somente se ela foi enviada
    if (dadosAtualizacao.placa !== undefined) {
      dadosAtualizacao.placa = dadosAtualizacao.placa.toUpperCase();
    }

    const veiculo = await prisma.veiculo.update({
      where: { id },
      data: dadosAtualizacao
    });

    return res.status(200).json({
      mensagem: 'Veículo atualizado com sucesso!',
      veiculo
    });

  } catch (erro) {
    console.error('Erro ao atualizar veículo:', erro);

    if (erro.code === 'P2025') {
      return res.status(404).json({
        erro: 'Veículo não encontrado.'
      });
    }

    if (erro.code === 'P2002') {
      return res.status(409).json({
        erro: 'Já existe um veículo com essa placa.'
      });
    }

    return res.status(500).json({
      erro: 'Erro ao atualizar veículo.'
    });
  }
}
// ======================================
// EXCLUIR VEÍCULO
// DELETE /veiculos/:id
// ======================================

export async function excluirVeiculo(req, res) {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        erro: 'ID inválido.'
      });
    }

    await prisma.veiculo.delete({
      where: { id }
    });

    return res.status(200).json({
      mensagem: 'Veículo removido com sucesso!'
    });

  } catch (erro) {
    console.error('Erro ao excluir veículo:', erro);

    if (erro.code === 'P2025') {
      return res.status(404).json({
        erro: 'Veículo não encontrado.'
      });
    }

    if (erro.code === 'P2003') {
      return res.status(409).json({
        erro: 'Não é possível excluir este veículo porque existem registros vinculados a ele.'
      });
    }

    return res.status(500).json({
      erro: 'Erro ao excluir veículo.'
    });
  }
}
