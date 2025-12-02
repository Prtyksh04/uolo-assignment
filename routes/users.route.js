import express, { Router } from "express";
import { awardStarToUser, getAllUser, getUserById } from "../controller/user.controller.js";

const router = Router();

router.get('/:id' , getUserById);
router.post('/:id/award' , awardStarToUser);
router.get('/' , getAllUser);

export default router;