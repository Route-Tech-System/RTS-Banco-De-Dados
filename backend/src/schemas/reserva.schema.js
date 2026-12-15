import { z } from "zod";

export const reservaSchema = z.object({
  motoristaId: z
    .number()
    .int()
    .positive({ message: "Motorista inválido." }),

  veiculoId: z
    .number()
    .int()
    .positive({ message: "Veículo inválido." }),

  inicio: z.coerce.date({
    message: "Informe uma data inicial válida.",
  }),

  fim: z.coerce.date({
    message: "Informe uma data final válida.",
  }),

  destino: z
    .string()
    .trim()
    .optional()
    .nullable(),

  finalidade: z
    .string()
    .trim()
    .optional()
    .nullable(),

  prioridade: z
    .string()
    .trim()
    .optional()
    .nullable(),
}).refine(
  (dados) => dados.fim > dados.inicio,
  {
    message: "A data final deve ser posterior à data inicial.",
    path: ["fim"],
  }
);