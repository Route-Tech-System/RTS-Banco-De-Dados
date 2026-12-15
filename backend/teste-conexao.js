
import prisma from './src/lib/prisma.js';

async function testarConexao() {
  try {
    await prisma.$connect();

    console.log('Conexão com PostgreSQL funcionando!');
  } catch (erro) {
    console.error('Erro na conexão:', erro);
  } finally {
    await prisma.$disconnect();
  }
}

testarConexao();
