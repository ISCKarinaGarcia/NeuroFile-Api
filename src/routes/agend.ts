import { Router } from "express";
import { checkJWT } from "../middelwares/checkJWT";
import { confirmAsistenceAgend, confirmLackAgend, getAgendValidatos } from "../validators/agend";
import { confirmAsistence, getAgend } from "../controllers/agend";
const router = Router();

router.get("/:user_id",checkJWT,getAgendValidatos,getAgend);
router.put("/asistence/confirm/:date_id",confirmAsistenceAgend,checkJWT,confirmAsistence);
router.put("/asistence/cancel/:date_id",confirmLackAgend,checkJWT,confirmAsistence);




export {router};