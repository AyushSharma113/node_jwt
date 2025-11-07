import express from 'express';
import { register, login, logout } from '../controller/user.controller.ts';

const router = express.Router();

router.route('/register').post(register);
router.route('/login').post(login);
router.route('/logout').get(logout);


export default router