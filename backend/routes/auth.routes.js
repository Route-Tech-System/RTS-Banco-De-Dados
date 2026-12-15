
import { Router } from 'express';

import {
  loginGestor,
  loginMotorista
} from '../src/controllers/auth.controller.js';

const router = Router();

router.post('/gestor', loginGestor);
router.post('/motorista', loginMotorista);

export default router;
