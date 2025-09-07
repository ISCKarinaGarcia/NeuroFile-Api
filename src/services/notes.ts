
import { log } from "console"
import {pool} from "../config/mysql_connection"
import { Res as ResponseInterface, ResClass} from "../interfaces/response/response"
import { ExpedientsFiltersInterface } from "../interfaces/expedients/expedients.filters"
import { PatientInterface } from "../interfaces/patients/patient.interface"
import { Expedient } from "../interfaces/expedients/expedients"
import moment from "moment"
import { Note as NoteInterface} from "../interfaces/notes/note.interface"
import { NotesFiltersInterface } from "../interfaces/notes/notes.filters"
const newResClassInstance = new ResClass()

const insertNote = async (note_data: NoteInterface,expedient_id:string) : Promise<ResponseInterface> =>  {

    let response:ResponseInterface = newResClassInstance.CreateNewResponse(false,[],false,'')

    try {

        //Verify if already exist an note with the same date
        const [result_select_note]:any = await pool.query('SELECT * FROM notas_clinicas WHERE id_expediente  = ?',[expedient_id])   

        

        let state = false
        result_select_note.forEach((note:any) => {

            if (moment(note.fecha).format('YYYY-MM-DD') == moment(note_data.date).format('YYYY-MM-DD')) {
                state = true
            }
        })

        if (state) {
            response.error = false
            response.result = false
            response.message = 'Note already exist with this date'
            return response 
        }



        //Insert the note info
        const {date,note} = note_data  
        const [result_insert_note]:any = await pool.query('INSERT INTO notas_clinicas (id,fecha,nota,id_expediente) VALUES (?,?,?,?)',[null,date,note,expedient_id])   

        if (result_insert_note.insertId == 0) {
            response.error = false
            response.result = false
            response.message = 'Note wasnt created'
            return response 
        }

        response.error = false
        response.result = true
        response.message = 'Note creates successfuly'
        return response 

    } catch (error) {
        response.result = false
        response.message = 'An error occurred while trying to insert the note information'
        response.data = error
        console.log('ERROR - Error trying to insert the note info' + error);
        return response 
    }
}

const selectNotes = async (filters:NotesFiltersInterface | null , expedient_id:string) : Promise<ResponseInterface> =>  {

    let response:ResponseInterface = newResClassInstance.CreateNewResponse(false,[],false,'')
    try {
        
        let [select_notes_result]:any = []
        switch (filters) {
            case null:
                [select_notes_result] = await pool.query(`SELECT n.*,p.nombre,p.apellido_paterno,p.apellido_materno FROM notas_clinicas n INNER JOIN expedientes e ON e.id = n.id_expediente INNER JOIN pacientes p ON p.id = e.id_paciente WHERE n.id_expediente = ?` , [expedient_id])
                break;
        
            default:
                [select_notes_result] = await pool.query(`SELECT n.*,p.nombre,p.apellido_paterno,p.apellido_materno FROM notas_clinicas n INNER JOIN expedientes e ON e.id = n.id_expediente INNER JOIN pacientes p ON p.id = e.id_paciente WHERE n.id_expediente = ? ${filters.start_date}  ${filters.end_date}`,[expedient_id])
                break;
        }
        if (select_notes_result.length == 0) {
            response.error = false
            response.result = false
            response.message = 'Do not exist expedients'
            return response
        }

        //Set the dato to te correcto format
        select_notes_result.forEach((note:any) => {
            note.fecha = moment(note.fecha).format('YYYY-MM-DD h:mm:s')
        })

        response.error = false
        response.result = true
        response.message = 'Expedients found'
        response.data = select_notes_result
        return response 
    } catch (error) {
        response.result = false
        response.message = 'An error occurred while trying to find the expedients'
        response.data = error
        return response 
    }
}

const selectNote = async (note_id:string) : Promise<ResponseInterface> =>  {

    let response:ResponseInterface = newResClassInstance.CreateNewResponse(false,[],false,'')
    try {
        
        const [select_note_result]:any = await pool.query(`SELECT * FROM notas_clinicas n WHERE n.id = ?`,[note_id])
        
        if (select_note_result.length == 0) {
            response.error = false
            response.result = false
            response.message = 'Do not exist the note'
            return response
        }

        //Set the dato to te correcto format
        select_note_result.forEach((note:any) => {
            note.fecha = moment(note.fecha).format('YYYY-MM-DD h:mm:s')
        })

        response.error = false
        response.result = true
        response.message = 'Note found'
        response.data = select_note_result
        return response 
    } catch (error) {
        response.result = false
        response.message = 'An error occurred while trying to find the note'
        response.data = error
        return response 
    }
}

const deleteNote = async (id:string) : Promise<ResponseInterface> =>  {

    let response:ResponseInterface = newResClassInstance.CreateNewResponse(false,[],false,'')

    try {

        //Delete from agents table
        const [delete_note_result]:any = await pool.query('DELETE FROM notas_clinicas WHERE id = ?',[id])
        if (delete_note_result.affectedRows == 0) {
            response.error = true
            response.result = false
            response.message = 'Note wasent removed'
            return response
        }
        response.error = false
        response.result = true
        response.message = 'Note removed successfuly'
        return response 
    } catch (error) {
        response.result = false
        response.message = 'An error occurred while trying to remove the note'
        response.data = error
        return response 
    }
}



export { insertNote,selectNotes,deleteNote,selectNote}