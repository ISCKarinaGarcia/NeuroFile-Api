import { Request,response,Response } from "express";
import { loginService,setPasswordService,verifyUserExistService } from "../services/auth";

const loginController = async ({body}: Request,res:Response) => {
    const {email,password} = body;
    const responseItem = await loginService({email,password});
    res.send(responseItem)
}

const verifyUserExistController = async ({body}: Request,res:Response) => {
    const {email} = body;
    const responseItem = await verifyUserExistService(email);
    res.send(responseItem)
}

const setPasswordController = async ({body,params}: Request,res:Response) => {
    const {password} = body;
    const {id} = params;
    const responseItem = await setPasswordService(password,id);
    res.send(responseItem)
}





export {loginController,verifyUserExistController,setPasswordController}