import { Request,Response } from "express"
import { Res as ResponseInterface } from "../interfaces/response/response";
import { handleHttp } from "../middelwares/error.handle";
import { deleteExpedient, insertExpedient, selectExpedient, selectExpedients, updateExpedients} from "../services/expedients.services"
import { ExpedientsFiltersClass, ExpedientsFiltersInterface } from "../interfaces/expedients/expedients.filters";
import { log } from "util";

const postExpedient = async ({body} : Request,res:Response) => {
    try {
        const {user_id} = body
        const {expedient} = body        
        const responseItem:ResponseInterface = await insertExpedient(expedient,user_id);
        res.send(responseItem); 
    } catch (error) {
        handleHttp(res,'An error ocurred trying to create the user')
    }
}

const getExpedient = async ({params} : Request,res:Response) => {
    try {
        const {id} = params
        const responseItem:ResponseInterface = await selectExpedient(id);
        res.send(responseItem); 
    } catch (error) {
        handleHttp(res,'An error ocurred trying to get the user')
    }
}

const getExpedients = async ({query,params} : Request,res:Response) => {
    
    try {

        const {user_id} = params
        
        
        let newExpedientsInterfaceInstance = new ExpedientsFiltersClass()
        let filters:(ExpedientsFiltersInterface|null) = newExpedientsInterfaceInstance.createFilters(query)
        
        let responseItem:ResponseInterface = {
            error: false,
            result: false,
            data: undefined
        }
        if (filters == null) {
            responseItem = await selectExpedients(null,user_id);
            res.send(responseItem); 
            

        }else{
            responseItem = await selectExpedients(filters,user_id);
            res.send(responseItem); 
        }
    } catch (error) {
        handleHttp(res,'An error ocurred trying to get the users')
    }
}

const putExpedient = async ({body,params} : Request,res:Response) => {
    try {
        const {id} = params
        const responseItem:ResponseInterface = await updateExpedients(body,id);
        res.send(responseItem); 
    } catch (error) {
        handleHttp(res,'An error ocurred trying to update the user')
    }
}

const removeExpedient = async ({params} : Request,res:Response) => {
    try {
        const {id} = params
        const responseItem:ResponseInterface = await deleteExpedient(id);
        res.send(responseItem); 
    } catch (error) {
        handleHttp(res,'An error ocurred trying to update the user')
    }
}





export {postExpedient,getExpedient,getExpedients,putExpedient,removeExpedient}