import express from 'express';
import { acceptInvite } from '../controllers/invite.controllers';

const router = express.Router();


router.post('/:id', acceptInvite);

export default router;