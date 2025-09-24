import express from 'express';
import {createUser,getUser,deleteUser,updateUser,userLogin,forgetPassword,resetPassword} from "../controller/user.js";

const router=express.Router();

router.route('/').post(createUser).get(getUser);

// router.get('/',getUser);

router.route('/:id').delete(deleteUser).patch(updateUser);

// router.patch('/:id', updateUser);

router.post("/forget-password", forgetPassword);
router.post("/reset-password/:token", resetPassword);
router.post('/login',userLogin);

export default router 