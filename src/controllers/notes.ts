import { Request,Response } from "express"
import { Res as ResponseInterface } from "../interfaces/response/response";
import { handleHttp } from "../middelwares/error.handle";
import { deleteNote, insertNote,selectNotes,selectNote } from "../services/notes";
import { NotesFiltersClass, NotesFiltersInterface } from "../interfaces/notes/notes.filters";

const postNote = async ({body,params} : Request,res:Response) => {

    try {
        const {id} = params   
    
        const responseItem:ResponseInterface = await insertNote(body,id);
        res.send(responseItem); 
    } catch (error) {
        handleHttp(res,'An error ocurred trying to create the note')
    }
}



const getNotes = async ({query,params} : Request,res:Response) => {
    
    try {

        const {expedient_id} = params
        
        
        let newNoteInterfaceInstacne = new NotesFiltersClass()
        let filters:(NotesFiltersInterface|null) = newNoteInterfaceInstacne.createFilters(query)
        
        let responseItem:ResponseInterface = {
            error: false,
            result: false,
            data: undefined
        }
        if (filters == null) {
            responseItem = await selectNotes(null,expedient_id);
            res.send(responseItem); 
            

        }else{
            responseItem = await selectNotes(filters,expedient_id);
            res.send(responseItem); 
        }
    } catch (error) {
        handleHttp(res,'An error ocurred trying to get the clinical_notes')
    }
}

const getNote = async ({query,params} : Request,res:Response) => {
    
    try {

        const {note_id} = params
        let responseItem:ResponseInterface = {
            error: false,
            result: false,
            data: undefined
        }

            responseItem = await selectNote(note_id);
            res.send(responseItem); 
        
    } catch (error) {
        handleHttp(res,'An error ocurred trying to get the clinical_notes')
    }
}

const removeNote = async ({params} : Request,res:Response) => {
    try {
        const {id} = params
        const responseItem:ResponseInterface = await deleteNote(id);
        res.send(responseItem); 
    } catch (error) {
        handleHttp(res,'An error ocurred trying to update the user')
    }
}






export {postNote,getNotes,removeNote,getNote}