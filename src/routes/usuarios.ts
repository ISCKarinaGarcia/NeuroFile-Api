import { Router } from "express";
import { createUsersValidations, deleteUserValidations, getUserValidations, getUsersValidations, updateUserValidations } from "../validators/user.validators";
import { getUser, postUser, getUsers, putUser, removeUser } from "../controllers/users"
import { checkJWT } from "../middelwares/checkJWT";

const router = Router();

/*
    EXAMPPLE-MIDDELWARE
    router.get("/" , checkJWT ,getExpedientes);
*/


router.get("/",getUsersValidations,checkJWT,getUsers);
router.get("/:id",getUserValidations,checkJWT,getUser);
router.post("/",createUsersValidations,checkJWT,postUser);
router.put("/:id",updateUserValidations,checkJWT,putUser);
router.delete("/:id",deleteUserValidations,checkJWT,removeUser);




export {router};