import { motoristaSchema } from './src/schemas/motorista.schema.js';

const resultado = motoristaSchema.safeParse({
  nome: "João Silva",
  cnh: "123",
  categoriaCnh: "B",
  validadeCnh: "2028-10-15",
  email: "joao@email.com",
  telefone: "71999999999",
  senha: "12345678"
});

console.log(resultado);