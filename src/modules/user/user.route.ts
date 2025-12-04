import express from 'express'
import { Request, Response } from 'express';
import { pool } from '../../config/db';
import { userControllers } from './user.controller';

const router = express.Router();


router.post('/', userControllers.createUser);

router.get('/', userControllers.getAllUsers);

router.get('/:id', userControllers.getSignleUser);

router.put('/:id', userControllers.updateUser);

export const userRoute = router;