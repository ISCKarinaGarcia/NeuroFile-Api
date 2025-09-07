import { Request,Response } from "express"
import { Res as ResponseInterface } from "../interfaces/response/response";
import { handleHttp } from "../middelwares/error.handle";
import { deleteNote, insertNote,selectNotes } from "../services/notes";
import { NotesFiltersClass, NotesFiltersInterface } from "../interfaces/notes/notes.filters";
import { DatesFiltersInterface,DatesFiltersClass } from "../interfaces/dates/dates.filters";
import { selectDates,deleteDate, insertDate, updateConfirmDate } from "../services/dates";




const getDates = async ({query,params} : Request,res:Response) => {
    
    try {

        const {expedient_id} = params
        
        
        let newDateInferfaceInstance = new DatesFiltersClass()
        let filters:(DatesFiltersInterface|null) = newDateInferfaceInstance.createFilters(query)
        
        const responseItem = await selectDates(filters,expedient_id);
        res.send(responseItem); 
        
    } catch (error) {
        handleHttp(res,'An error ocurred trying to get the dates')
    }
}




const removeDate = async ({params} : Request,res:Response) => {
    try {
        const {date_id} = params
        const responseItem:ResponseInterface = await deleteDate(date_id);
        res.send(responseItem); 
    } catch (error) {
        handleHttp(res,'An error ocurred trying to delete the date')
    }
}

const postDate = async ({params,body} : Request,res:Response) => {
    try {
        const {expedient_id} = params
        const responseItem:ResponseInterface = await insertDate(body,expedient_id);
        res.send(responseItem); 
    } catch (error) {
        handleHttp(res,'An error ocurred trying to create the date')
    }
}

const confirmDate = async ({params,body} : Request,res:Response) => {
    try {
        const {date_id} = params
        const {status} = body
        const responseItem:ResponseInterface = await updateConfirmDate(date_id,status);
        res.send(responseItem); 
    } catch (error) {
        handleHttp(res,'An error ocurred trying to create the date')
    }
}

const cancelDate = async ({params,body} : Request,res:Response) => {
    try {
        const {date_id} = params
        const {status} = body
        const responseItem:ResponseInterface = await updateConfirmDate(date_id,status);
        res.send(responseItem); 
    } catch (error) {
        handleHttp(res,'An error ocurred trying to create the date')
    }
}




export {getDates,removeDate,postDate,confirmDate,cancelDate}