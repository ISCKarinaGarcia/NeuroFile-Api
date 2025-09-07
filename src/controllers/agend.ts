import { Request,Response } from "express"
import { Res as ResponseInterface } from "../interfaces/response/response";
import { handleHttp } from "../middelwares/error.handle";
import { deleteNote, insertNote,selectNotes,selectNote } from "../services/notes";
import { DatesFiltersClass, DatesFiltersInterface } from "../interfaces/dates/dates.filters";
import { selectDates } from "../services/dates";
import { selectAgendDates, updateConfirmAsistence, updateConfirmLack } from "../services/agend";
import { AgendFiltersInterface,AgendFiltersClass } from "../interfaces/agend/agend.filters";
import { log } from "console";
const postNote = async ({body,params} : Request,res:Response) => {
    try {
        const {id} = params       
        const responseItem:ResponseInterface = await insertNote(body,id);
        res.send(responseItem); 
    } catch (error) {
        handleHttp(res,'An error ocurred trying to create the note')
    }
}

const getAgend = async ({query,params} : Request,res:Response) => {

    try {


        const {user_id} = params
        
        
        let newAgendFiltersClassInstance = new AgendFiltersClass()
        let filters:(AgendFiltersInterface|null) = newAgendFiltersClassInstance.createFilters(query)
        
            const responseItem = await selectAgendDates(filters,user_id);
            res.send(responseItem); 
        
    } catch (error) {
        handleHttp(res,'An error ocurred trying to get the dates of the agend')
    }
}

const confirmAsistence = async ({params,body} : Request,res:Response) => {
    
    try {

        const {date_id} = params
        const {asistence} = body        
        const responseItem = await updateConfirmAsistence(date_id,asistence);
        res.send(responseItem); 
        
    } catch (error) {
        handleHttp(res,'An error ocurred trying to get the clinical_notes')
    }
}

const confirmLack = async ({params,body} : Request,res:Response) => {
    
    try {

        const {date_id} = params
        const {asistence} = body
        
        const responseItem = await updateConfirmLack(date_id,asistence);
        res.send(responseItem); 
        
    } catch (error) {
        handleHttp(res,'An error ocurred trying to get the clinical_notes')
    }
}







export {postNote,getAgend,confirmAsistence,confirmLack}