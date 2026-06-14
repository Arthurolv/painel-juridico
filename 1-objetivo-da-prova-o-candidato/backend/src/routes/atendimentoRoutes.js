import { Router } from 'express';
import {
  getAtendimentos,
  getAtendimentoById
} from '../controllers/atendimentoController.js';

const router = Router();

router.get('/', getAtendimentos);
router.get('/:id', getAtendimentoById);

export default router;
