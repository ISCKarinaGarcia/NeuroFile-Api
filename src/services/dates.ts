
import {pool} from "../config/mysql_connection"
import { Res as ResponseInterface, ResClass} from "../interfaces/response/response"
import moment from "moment"
import { DatesFiltersInterface } from "../interfaces/dates/dates.filters"
import { Dates } from "../interfaces/dates/dates.interface"
import { log } from "console"
const newResClassInstance = new ResClass()

const insertDate = async (date_data: Dates,expedient_id:string) : Promise<ResponseInterface> =>  {

    let response:ResponseInterface = newResClassInstance.CreateNewResponse(false,[],false,'')

    try {

        //Get the id patient 
        const [result_select_patient_id]:any = await pool.query('SELECT id_paciente FROM expedientes e WHERE e.id  = ?',[expedient_id])   
        
        if (result_select_patient_id.length == 0) {
            response.error = false
            response.result = false
            response.message = 'Cannot get the patient id'
            return response 
        }

        const patient_id = result_select_patient_id[0].id_paciente
        const{date,asistence,status} = date_data

        //Verify if already exist an date with the same date
        const [result_select_date]:any = await pool.query('SELECT * FROM citas WHERE citas.fecha  = ?',[date])   

        if (result_select_date.length > 0) {
            response.error = false
            response.result = false
            response.message = 'Already exist a date in this day'
            return response 
        }

        //Insert the note info
        const [result_insert_date]:any = await pool.query('INSERT INTO citas (id,fecha,estatus,asistencia,id_paciente) VALUES (?,?,?,?,?)',[null,date,status,asistence,patient_id])   

        if (result_insert_date.insertId == 0) {
            response.error = false
            response.result = false
            response.message = 'Date wasnt created'
            return response 
        }

        response.error = false
        response.result = true
        response.message = 'Date create successfuly'
        return response 

    } catch (error) {
        response.result = false
        response.message = 'An error occurred while trying to insert the date'
        response.data = error
        console.log('ERROR - Error trying to insert the date info' + error);
        return response 
    }
}

const selectDates = async (filters:DatesFiltersInterface | null , expedient_id:string) : Promise<ResponseInterface> =>  {

    let response:ResponseInterface = newResClassInstance.CreateNewResponse(false,[],false,'')
    try {
        

        const [select_dates_result]:any = await pool.query(`SELECT c.* FROM citas c INNER JOIN pacientes p ON p.id = c.id_paciente INNER JOIN expedientes e ON p.id = e.id_paciente WHERE e.id = ? ${filters?.start_date}  ${filters?.end_date}`,[expedient_id])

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
        response.message = 'An error occurred while trying to find the dates'
        response.data = error
        return response 
    }
}

const deleteDate = async (id:string) : Promise<ResponseInterface> =>  {

    let response:ResponseInterface = newResClassInstance.CreateNewResponse(false,[],false,'')
    
    try {

        //Get 
        //Delete from agents table
        const [delete_date_result]:any = await pool.query('DELETE FROM citas WHERE id  = ? ',[id])
        if (delete_date_result.affectedRows == 0) {
            response.error = true
            response.result = false
            response.message = 'Date wasent removed'
            return response
        }
        response.error = false
        response.result = true
        response.message = 'Date removed successfuly'
        return response 
    } catch (error) {
        response.result = false
        response.message = 'An error occurred while trying to remove the date'
        response.data = error
        return response 
    }
}

const updateConfirmDate = async (id:string,status:string) : Promise<ResponseInterface> =>  {

    let response:ResponseInterface = newResClassInstance.CreateNewResponse(false,[],false,'')    
    try {

        //Get 
        //Delete from agents table
        const [result_confirm_date]:any = await pool.query('UPDATE citas SET estatus  = ?  WHERE id  = ? ',[status,id])
        if (result_confirm_date.affectedRows == 0) {
            response.error = true
            response.result = false
            response.message = 'Date wasent confirm'
            return response
        }
        response.error = false
        response.result = true
        response.message = 'Date confrimed successfuly'
        return response 

    } catch (error) {
        response.result = false
        response.message = 'An error occurred while trying to confrim the date'
        response.data = error
        return response 
    }
}

const updateCancelDate = async (id:string,status:string) : Promise<ResponseInterface> =>  {

    let response:ResponseInterface = newResClassInstance.CreateNewResponse(false,[],false,'')    
    try {

        //Get 
        //Delete from agents table
        const [result_cancel_date]:any = await pool.query('UPDATE citas SET estatus  = ?  WHERE id  = ? ',[status,id])
        if (result_cancel_date.affectedRows == 0) {
            response.error = true
            response.result = false
            response.message = 'Date wasent cancel'
            return response
        }
        response.error = false
        response.result = true
        response.message = 'Date canceled successfuly'
        return response 
        
    } catch (error) {
        response.result = false
        response.message = 'An error occurred while trying to cancel the date'
        response.data = error
        return response 
    }
}



export { insertDate,selectDates,deleteDate,updateConfirmDate,updateCancelDate}