import { NextFunction, Request,Response } from "express";
import {check,param,query} from 'express-validator';
import { handleValidatons } from "../middelwares/validaitons.handle";

const createExpedientValidations = [
    check('user_id')
    .exists()
    .notEmpty()
    .isString(),
    check('expedient.patient.name')
    .exists()
    .notEmpty()
    .isString(),
    check('expedient.patient.phone')
    .exists()
    .isString(),
    check('expedient.patient.age')
    .exists()
    .notEmpty()
    .isString(),
    check('expedient.patient.sex')
    .exists()
    .notEmpty()
    .isString(),
    check('expedient.patient.lastname')
    .exists()
    .notEmpty()
    .isString(),
    check('expedient.patient.second_lastname')
    .exists()
    .notEmpty()
    .isString(),
    check('expedient.patient.ocupation')
    .exists()
    .notEmpty()
    .isString(),
    check('expedient.patient.address')
    .exists()
    .notEmpty()
    .isString(),
    check('expedient.patient.status')
    .exists()
    .notEmpty()
    .isBoolean(),
    check('expedient.expedient.reason_of_consultation')
    .exists()
    .notEmpty()
    .isString(),
    check('expedient.expedient.circunstances_of_appearance')
    .exists()
    .notEmpty()
    .isString(),
    check('expedient.expedient.sintoms')
    .exists()
    .notEmpty()
    .isArray(),
    check('expedient.expedient.physical_description')
    .exists()
    .notEmpty()
    .isString(),
    check('expedient.expedient.demand_of_treatment')
    .exists()
    .notEmpty()
    .isString(),
    check('expedient.expedient.school_area')
    .exists()
    .notEmpty()
    .isString(),
    check('expedient.expedient.work_area')
    .exists()
    .notEmpty()
    .isString(),
    check('expedient.expedient.significative_events')
    .exists()
    .notEmpty()
    .isString(),
    check('expedient.expedient.psychosexual_development')
    .exists()
    .notEmpty()
    .isString(),
    check('expedient.expedient.familiogram')
    .exists()
    .notEmpty()
    .isString(),
    check('expedient.expedient.relationship_and_family_area')
    .exists()
    .notEmpty()
    .isString(),
    check('expedient.expedient.family_mapping')
    .exists()
    .notEmpty()
    .isString(),
    check('expedient.expedient.family_diagnostic_impressions')
    .exists()
    .notEmpty()
    .isString(),
    check('expedient.expedient.family_hypothesis')
    .exists()
    .notEmpty()
    .isString(),
    check('expedient.expedient.mind_test')
    .exists()
    .notEmpty()
    .isString(),
    check('expedient.expedient.diagnostic_indications')
    .exists()
    .notEmpty()
    .isString(),
    check('expedient.expedient.therapeutic_modality')
    .exists()
    .notEmpty()
    .isArray(),
    check('expedient.expedient.therapeutic_objective')
    .exists()
    .notEmpty()
    .isString(),
    check('expedient.expedient.therapeutic_pronostic')
    .exists()
    .notEmpty()
    .isString(),
    check('expedient.expedient.therapeutic_focus')
    .exists()
    .notEmpty()
    .isString(),
    check('expedient.expedient.diagnostic_impresions_whith_dcm_and_cie')
    .exists()
    .notEmpty()
    .isArray(),
    (req:Request,res:Response,next:NextFunction) => {
        handleValidatons(req,res,next)
    }
]

const getExpedientsValidations = [
    param('user_id')
    .exists()
    .notEmpty()
    .isString(),
    query('name')
    .exists()
    .isString(),
    query('lastname')
    .exists()
    .isString(),
    query('second_lastname')
    .exists()
    .isString(),
    (req:Request,res:Response,next:NextFunction) => {
        handleValidatons(req,res,next)
    }
]

const getExpedientValidations = [
    param('id')
    .exists()
    .isString(),
    (req:Request,res:Response,next:NextFunction) => {
        handleValidatons(req,res,next)
    }
]

const deleteExpedientValidations = [
    param('id')
    .exists()
    .notEmpty()
    .isString(),
    (req:Request,res:Response,next:NextFunction) => {
        handleValidatons(req,res,next)
    }
]


export {createExpedientValidations,getExpedientsValidations,getExpedientValidations,deleteExpedientValidations};