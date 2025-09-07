import { NextFunction, Request,Response } from "express";
import {check,param,query} from 'express-validator';
import { handleValidatons } from "../middelwares/validaitons.handle";



const getAgendValidatos = [
    param('user_id')
    .exists()
    .notEmpty()
    .isString(),
    query('start_date')
    .exists()
    .isString(),
    query('end_date')
    .exists()
    .isString(),
    query('asistence')
    .exists()
    .isString(),
    (req:Request,res:Response,next:NextFunction) => {
        handleValidatons(req,res,next)
    }
]

const confirmAsistenceAgend = [
    param('date_id')
    .exists()
    .notEmpty()
    .isString(),
    check('asistence')
    .exists()
    .isNumeric(),
    (req:Request,res:Response,next:NextFunction) => {
        handleValidatons(req,res,next)
    }
]

const confirmLackAgend = [
    param('date_id')
    .exists()
    .notEmpty()
    .isString(),
    check('asistence')
    .exists()
    .isNumeric(),
    (req:Request,res:Response,next:NextFunction) => {
        handleValidatons(req,res,next)
    }
]



export {getAgendValidatos,confirmAsistenceAgend,confirmLackAgend};