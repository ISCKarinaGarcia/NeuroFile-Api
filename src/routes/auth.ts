import { Router } from "express";
import { loginController, setPasswordController, verifyUserExistController } from "../controllers/auth";
import { setPasswordValidations, verifyUserExistValidations } from "../validators/auth.validators";
const router = Router();

/*
    EXAMPPLE-MIDDELWARE
    router.get("/" , checkJWT ,getExpedientes);
*/


router.post("/login",loginController);
router.post("/verify-user",verifyUserExistValidations,verifyUserExistController);
router.post("/set-password/:id",setPasswordValidations,setPasswordController);





export {router};