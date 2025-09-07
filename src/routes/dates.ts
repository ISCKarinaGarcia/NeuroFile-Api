import { Router } from "express";
import { checkJWT } from "../middelwares/checkJWT";
import { createNotetValidations, getNotesValidations } from "../validators/notes.validators";
import { cancelDateValidations, confirmDateValidations, createDateValidations, deleteDateValidations, getDatesValidatos } from "../validators/dates.validators";
import { getNotes, postNote, removeNote } from "../controllers/notes";
import { cancelDate, confirmDate, getDates, postDate, removeDate } from "../controllers/dates";
const router = Router();

/*
    EXAMPPLE-MIDDELWARE
    router.get("/" , checkJWT ,getExpedientes);
*/


router.get("/:expedient_id",checkJWT,getDatesValidatos,getDates);
router.post("/create/:expedient_id",createDateValidations,postDate);
router.put("/confirm/:date_id",confirmDateValidations,checkJWT,confirmDate);
router.put("/cancel/:date_id",cancelDateValidations,checkJWT,cancelDate);
router.delete("/delete/:date_id",checkJWT,deleteDateValidations,removeDate);




export {router};