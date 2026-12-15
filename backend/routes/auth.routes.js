
import { Router } from 'express';

import {
  loginGestor,
  loginMotorista
} from '../src/controllers/auth.controller.js';

const router = Router();

router.post('/gestor/login', loginGestor);
router.post('/motorista/login', loginMotorista);

export default router;
