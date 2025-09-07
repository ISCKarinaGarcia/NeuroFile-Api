import { Router } from "express";
import { checkJWT } from "../middelwares/checkJWT";
import { createExpedientValidations, getExpedientValidations, getExpedientsValidations, deleteExpedientValidations} from "../validators/expedients.validators";
import { postExpedient,getExpedients, getExpedient, removeExpedient } from "../controllers/expedients";
const router = Router();

/*
    EXAMPPLE-MIDDELWARE
    router.get("/" , checkJWT ,getExpedientes);
*/


router.get("/:user_id",getExpedientsValidations,checkJWT,getExpedients);
router.get("/expedient/:id",getExpedientValidations,checkJWT,getExpedient);
router.post("/",createExpedientValidations,postExpedient);
router.put("/:id",checkJWT);
router.delete("/:id",deleteExpedientValidations,checkJWT,removeExpedient);




export {router};