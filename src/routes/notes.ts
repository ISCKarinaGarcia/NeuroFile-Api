import { Router } from "express";
import { checkJWT } from "../middelwares/checkJWT";
import { createNotetValidations, getNoteValidations, getNotesValidations } from "../validators/notes.validators";
import { getNote, getNotes, postNote, removeNote } from "../controllers/notes";
const router = Router();

/*
    EXAMPPLE-MIDDELWARE
    router.get("/" , checkJWT ,getExpedientes);
*/


router.get("/:expedient_id",checkJWT,getNotesValidations,getNotes);
router.get("/view/:note_id",getNoteValidations,checkJWT,getNote);
router.post("/:id",createNotetValidations,checkJWT,postNote);
router.put("/:id",checkJWT);
router.delete("/:id",checkJWT,removeNote);




export {router};