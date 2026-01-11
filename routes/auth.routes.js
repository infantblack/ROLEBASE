import { Router } from 'express';
const router = Router();

import { login } from '../controllers/auth.controller';
import { refreshAccessToken } from '../controllers/refreshToken.controller';

router.post('/login', login);
router.post('/refresh-token', refreshAccessToken);

export default router;
