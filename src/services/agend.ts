
import { log } from "console"
import {pool} from "../config/mysql_connection"
import { Res as ResponseInterface, ResClass} from "../interfaces/response/response"
import { ExpedientsFiltersInterface } from "../interfaces/expedients/expedients.filters"
import { PatientInterface } from "../interfaces/patients/patient.interface"
import { Expedient } from "../interfaces/expedients/expedients"
import moment from "moment"
import { Note as NoteInterface} from "../interfaces/notes/note.interface"
import { NotesFiltersInterface } from "../interfaces/notes/notes.filters"
import { DatesFiltersInterface } from "../interfaces/dates/dates.filters"
import { AgendFiltersInterface } from "../interfaces/agend/agend.filters"
const newResClassInstance = new ResClass()


const selectAgendDates = async (filters:AgendFiltersInterface | null , user_id:string) : Promise<ResponseInterface> =>  {


    let response:ResponseInterface = newResClassInstance.CreateNewResponse(false,[],false,'')
    try {

        let [select_dates_result]:any = await pool.query(`SELECT c.*,e.id as id_expediente,p.nombre,p.apellido_paterno,p.apellido_materno FROM citas c  INNER JOIN pacientes p ON p.id = c.id_paciente INNER JOIN usuarios u ON u.id = p.id_usuario INNER JOIN expedientes e ON e.id_paciente = p.id WHERE u.id = ? AND c.estatus = 1 ${filters?.start_date}  ${filters?.end_date} ${filters?.asistence}`,[user_id])
        if (select_dates_result.length == 0) {

            response.error = false
            response.result = false
            response.message = 'Do not exist dates'
            return response
        }

        
        //Set the dato to te correcto format
        select_dates_result.forEach((date:any) => {
            date.fecha = moment(date.fecha).format('YYYY-MM-DD hh:mm:ss')
        })

        response.error = false
        response.result = true
        response.message = 'Dates found'
        response.data = select_dates_result
        return response 
    } catch (error) {

        response.result = false
        response.message = 'An error occurred while trying to find the agend´s dates' 
        response.data = error
        return response 
    }
}

const updateConfirmAsistence = async (id:string,asistence:string) : Promise<ResponseInterface> =>  {

    let response:ResponseInterface = newResClassInstance.CreateNewResponse(false,[],false,'')
    try {
        //Delete from agents table
        const [confirm_asistence_result]:any = await pool.query('UPDATE citas SET asistencia = ? WHERE id = ?',[asistence,id])
        if (confirm_asistence_result.affectedRows == 0) {
            response.error = true
            response.result = false
            response.message = 'Asistence wasent confirm'
            return response
        }
        response.error = false
        response.result = true
        response.message = 'Asistence confirm successfuly'
        return response 
    } catch (error) {
        response.result = false
        response.message = 'An error occurred while trying to confirm the asistence'
        response.data = error
        return response 
    }
}

const updateConfirmLack = async (id:string,asistence:string) : Promise<ResponseInterface> =>  {

    let response:ResponseInterface = newResClassInstance.CreateNewResponse(false,[],false,'')
    try {
        //Delete from agents table
        const [confirm_asistence_result]:any = await pool.query('UPDATE citas SET asistencia = ? WHERE id = ?',[asistence,id])
        if (confirm_asistence_result.affectedRows == 0) {
            response.error = true
            response.result = false
            response.message = 'Was not possible confirm the lack'
            return response
        }
        response.error = false
        response.result = true
        response.message = 'Lack confirmed successfuly'
        return response 
    } catch (error) {
        response.result = false
        response.message = 'An error occurred while trying to confirm the lack'
        response.data = error
        return response 
    }
}

export {selectAgendDates,updateConfirmAsistence,updateConfirmLack}