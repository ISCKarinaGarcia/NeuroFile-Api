import { NextFunction, Request,Response } from "express";
import {check,param,query} from 'express-validator';
import { handleValidatons } from "../middelwares/validaitons.handle";

const createDateValidations = [
    param('expedient_id')
    .exists()
    .notEmpty()
    .isString(),
    check('status')
    .exists()
    .notEmpty()
    .isBoolean(),
    check('asistence')
    .exists()
    .notEmpty()
    .isNumeric(),
    check('date')
    .exists()
    .notEmpty()
    .isString(),
    (req:Request,res:Response,next:NextFunction) => {
        handleValidatons(req,res,next)
    }
]

const getDatesValidatos = [
    param('expedient_id')
    .exists()
    .notEmpty()
    .isString(),
    query('start_date')
    .exists()
    .isString(),
    query('end_date')
    .exists()
    .isString(),
    (req:Request,res:Response,next:NextFunction) => {
        handleValidatons(req,res,next)
    }
]


const confirmDateValidations = [
    param('date_id')
    .exists()
    .isString(),
    check('status')
    .exists()
    .isBoolean(),
    (req:Request,res:Response,next:NextFunction) => {
        handleValidatons(req,res,next)
    }
]

const cancelDateValidations = [
    param('date_id')
    .exists()
    .isString(),
    check('status')
    .exists()
    .isBoolean(),
    (req:Request,res:Response,next:NextFunction) => {
        handleValidatons(req,res,next)
    }
]
const deleteDateValidations = [
    param('date_id')
    .exists()
    .notEmpty()
    .isString(),
    (req:Request,res:Response,next:NextFunction) => {
        handleValidatons(req,res,next)
    }
]


export {createDateValidations,getDatesValidatos,confirmDateValidations,deleteDateValidations,cancelDateValidations};