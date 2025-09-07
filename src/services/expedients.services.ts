
import { log } from "console"
import {pool} from "../config/mysql_connection"
import { Res as ResponseInterface, ResClass} from "../interfaces/response/response"
import { Users } from "../interfaces/users/users"
import { UsersFilters } from "../interfaces/users/users.filters"
import { encrypt } from "../utils/bcrypt.handle"
import { Paginator } from "../interfaces/paginator/paginator.interface"
import { ExpedientsFiltersInterface } from "../interfaces/expedients/expedients.filters"
import { PatientInterface } from "../interfaces/patients/patient.interface"
import { Expedient } from "../interfaces/expedients/expedients"
import moment from "moment"
import { Interface } from "readline"
const newResClassInstance = new ResClass()

const insertExpedient = async (expedient: Expedient,user_id:string) : Promise<ResponseInterface> =>  {

    let response:ResponseInterface = newResClassInstance.CreateNewResponse(false,[],false,'')

    try {

        //Insert the patient info
        const patient = expedient.patient
        const response_insert_patient =  await insertPatient(patient,user_id)
        
        if (response_insert_patient.error) {
            response = response_insert_patient
            return response 
        }

        //Insert the expedient info
        const patient_id = response_insert_patient.data
        const response_insert_expedient_data = await insertExpedientData(expedient.expedient,patient_id)

        if (response_insert_expedient_data.error) {
            response = response_insert_expedient_data
            return response 
        }

        //Insert the symptoms of the expedient 
        const expedient_id = response_insert_expedient_data.data

        const {sintoms} = expedient.expedient
        const response_insert_sintoms = await insertSintoms(sintoms,expedient_id)

        if (response_insert_sintoms.error) {
            response = response_insert_expedient_data
            return response 
        }


        //Insert Therapeutic Modality
        const therapeutic_modality = expedient.expedient.therapeutic_modality
        const response_insert_therapeutic_modalitys  = await therapeuticModality(therapeutic_modality,expedient_id) 
        
        if (response_insert_therapeutic_modalitys.error) {
            response = response_insert_therapeutic_modalitys
            return response 
        }

        //Insert Diagnostic Impresions
        const {diagnostic_impresions_whith_dcm_and_cie} = expedient.expedient
        const response_insert_diagnostic_impresions_whith_dcm_and_cie  = await diagnosticImpresionsDcmCie(diagnostic_impresions_whith_dcm_and_cie,expedient_id) 
        
        if (response_insert_diagnostic_impresions_whith_dcm_and_cie.error) {
            response = response_insert_diagnostic_impresions_whith_dcm_and_cie
            return response 
        }
              

        response.error = false
        response.result = true
        response.message = 'Expedient created successfuly'
        return response 

    } catch (error) {
        response.result = false
        response.message = 'An error occurred while trying to insert the expedient information'
        response.data = error
        console.log('ERROR - Error trying to insert the expedient info' + error);
        return response 
    }
}

const selectExpedient = async (id:string) : Promise<ResponseInterface> =>  {

    let response:ResponseInterface = newResClassInstance.CreateNewResponse(false,[],false,'')

    try {
        const [select_expedient_result]:any = await pool.query('SELECT e.*,p.* FROM expedientes e INNER JOIN pacientes p on p.id = e.id_paciente WHERE e.id = ?',[id])
        if (select_expedient_result.length == 0) {
            response.error = false
            response.result = false
            response.message = 'The expedient does not exist'
            return response
        }

        //Get the sintomas and add as a property in the expedient
        const [select_sintoms_result]:any = await pool.query('SELECT sintoma FROM sintomas WHERE sintomas.id_expediente = ?',[id])
        if (select_sintoms_result.length == 0) {
            response.error = false
            response.result = false
            response.message = 'The expedient does not have sintoms'
            return response
        }

        
        let sintoms_array:string[] = []
        select_sintoms_result.forEach( (sintom:any) => {
            sintoms_array.push(sintom.sintoma)
        })

        select_expedient_result[0].sintomas = sintoms_array

        //Get the therapeutic modality and add as a property in the expedient
        const [select_therapeutic_modality]:any = await pool.query('SELECT * FROM modalidades_terapeuticas m WHERE m.id_expediente = ?',[id])
        if (select_therapeutic_modality.length == 0) {
            response.error = false
            response.result = false
            response.message = 'The expedient does not have therapeutics modalitys'
            return response
        }
        
        let therapeutic_modalitys = select_therapeutic_modality 
        select_expedient_result[0].modalidad_terapeutica = therapeutic_modalitys

        //Get diagnostic impreions
        const [select_diagnostic_impresions_dcm_cie]:any = await pool.query('SELECT * FROM impresiones_diagnosticas  WHERE impresiones_diagnosticas.id_expediente = ?',[id])
        if (select_diagnostic_impresions_dcm_cie.length == 0) {
            response.error = false
            response.result = false
            response.message = 'The expedient does not have diagnostic impresions'
            return response
        }
        
        let diagnostic_impresions_dcm_cie = select_diagnostic_impresions_dcm_cie  
        select_expedient_result[0].impresiones_diagnosticas_dcm_cie = diagnostic_impresions_dcm_cie  
        


        response.error = false
        response.result = true
        response.message = 'Expedient found successfuly'
        response.data = select_expedient_result
        return response 
    } catch (error) {
        response.result = false
        response.message = 'An error occurred while trying to find the expedient'
        response.data = error
        return response 
    }
}

const selectExpedients = async (filters:ExpedientsFiltersInterface | null,user_id:string) : Promise<ResponseInterface> =>  {

    let response:ResponseInterface = newResClassInstance.CreateNewResponse(false,[],false,'')
    try {
        
        let [select_expedients_result]:any = []
        switch (filters) {
            case null:
                [select_expedients_result] = await pool.query(`SELECT p.nombre,p.apellido_paterno,p.apellido_materno,e.id,e.fecha_creacion from pacientes p
                INNER JOIN expedientes e ON e.id_paciente = p.id
                INNER JOIN usuarios u ON u.id = p.id_usuario
                WHERE u.id = ?` , [user_id])
                break;
        
            default:
                [select_expedients_result] = await pool.query(`SELECT p.nombre,p.apellido_paterno,p.apellido_materno,e.id,e.fecha_creacion from pacientes p
                INNER JOIN expedientes e ON e.id_paciente = p.id
                INNER JOIN usuarios u ON u.id = p.id_usuario
                WHERE u.id = ? ${filters.name}  ${filters.lastname} ${filters.second_lastname}`,[user_id])
                break;
        }
        if (select_expedients_result.length == 0) {
            response.error = false
            response.result = false
            response.message = 'Do not exist expedients'
            return response
        }

        //Set the dato to te correcto format
        select_expedients_result.forEach((expedient:any) => {
            expedient.fecha_creacion = moment(expedient.fecha_creacion).format('YYYY-MM-DD h:mm:s')
        })

        response.error = false
        response.result = true
        response.message = 'Expedients found'
        response.data = select_expedients_result
        return response 
    } catch (error) {
        response.result = false
        response.message = 'An error occurred while trying to find the expedients'
        response.data = error
        return response 
    }
}

const updateExpedients = async (user: Users,id:string) : Promise<ResponseInterface> =>  {

    let response:ResponseInterface = newResClassInstance.CreateNewResponse(false,[],false,'')

    try {
        const {name,lastname,second_lastname,email,rol,status} = user

        const [update_agent_result]:any = await pool.query('UPDATE usuarios SET nombre = ?, apellido_paterno = ?, apellido_materno = ?, rol = ?, correo = ?, estatus = ? WHERE id = ?',[name,lastname,second_lastname,rol,email,status,id])
        if (update_agent_result.affectedRows == 0) {
            response.error = true
            response.result = false
            response.message = 'Agent wasent updated'
            return response
        }
        response.error = false
        response.result = true
        response.message = 'Agent updated successfuly'
        return response 
    } catch (error) {
        response.result = false
        response.message = 'An error occurred while trying to update the agent'
        response.data = error
        return response 
    }
}

const deleteExpedient = async (id:string) : Promise<ResponseInterface> =>  {

    let response:ResponseInterface = newResClassInstance.CreateNewResponse(false,[],false,'')

    try {

        //Delete from agents table
        const [delete_expedient_result]:any = await pool.query('DELETE FROM expedientes WHERE id = ?',[id])
        if (delete_expedient_result.affectedRows == 0) {
            response.error = true
            response.result = false
            response.message = 'Expedient wasent removed'
            return response
        }
        response.error = false
        response.result = true
        response.message = 'Expedient removed successfuly'
        return response 
    } catch (error) {
        response.result = false
        response.message = 'An error occurred while trying to remove the expedient'
        response.data = error
        return response 
    }
}


//Functions to sabe the expedient data 

//insert patient
async function insertPatient(patient:PatientInterface,user_id:string):Promise<ResponseInterface>{
    let response:ResponseInterface = newResClassInstance.CreateNewResponse(false,[],false,'')
    try {                

        
        const {name,lastname,second_lastname,age,sex,address,status,ocupation,phone} = patient
        const [resutl_insert_patient]:any = await pool.query('INSERT INTO pacientes (id,nombre,apellido_paterno,apellido_materno,edad,sexo,direccion,estatus,ocupacion,id_usuario,telefono) VALUES (?,?,?,?,?,?,?,?,?,?,?)',[null,name,lastname,second_lastname,age,sex,address,status,ocupation,user_id,phone])
        
        if (!resutl_insert_patient.insertId) {
            response.result = false
            response.message = 'Patient info wasnt inserted'
            response.error = false
            return response
        }
        response.result = true
        response.message = 'Patient info was inserted'
        response.error = false
        response.data = resutl_insert_patient.insertId 
        return response

    } catch (error) {
        response.result = false
        response.message = 'Error trying insert the patient info'
        response.error = true
        response.data = error
        console.log('Insert patietn info - ERROR - ' + error);
        
        return response
    }
}

//Insert expedient data
async function insertExpedientData(expedient:any,patient_id:string):Promise<ResponseInterface>{
    let response:ResponseInterface = newResClassInstance.CreateNewResponse(false,[],false,'')
    try {
        const {circunstances_of_appearance,demand_of_treatment,diagnostic_indications,familiogram,family_diagnostic_impressions,family_hypothesis,family_mapping,mind_test,physical_description,psychosexual_development,reason_of_consultation,relationship_and_family_area,school_area,significative_events,therapeutic_focus,therapeutic_objective,therapeutic_pronostic,therapeutic_strategies,work_area} = expedient
        let actual_date =  moment(new Date()).format('YYYY-MM-DD h:mm:s')
        const [result_insert_expedient_data]:any = await pool.query('INSERT INTO expedientes (id,circunstancias_aparicion,descripcion_fisica,demanda_tratamiento,area_escolar,area_laboral,acontecimientos_significativos,desarrollo_psicosexual,foco_terapeutico,objetivo_terapeutico,estrategia_terapeutica,pronostico_terapeutico,familiograma,area_familiar_relacion,mapeo_familiar,impresiones_diagnosticas_familia,hipotesis_familiar,examen_mental,indicaciones_diagnosticas,motivo_consulta,fecha_creacion,id_paciente) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)',[null,circunstances_of_appearance,physical_description,demand_of_treatment,school_area,work_area,significative_events,psychosexual_development,therapeutic_focus,therapeutic_objective,therapeutic_strategies,therapeutic_pronostic,familiogram,relationship_and_family_area,family_mapping,family_diagnostic_impressions,family_hypothesis,mind_test,diagnostic_indications,reason_of_consultation,actual_date,patient_id])
        if(result_insert_expedient_data.insertId == 0){
            response.message = 'Expedient wasnt insert'
            response.result = false
            response.error = false
            return response
        }
        response.message = 'Expedient was insert'
        response.result = true
        response.error = false
        response.data = result_insert_expedient_data.insertId
        return response

    } catch (error) {
        response.message = 'Error trying insert the expedient data'
        response.result = false
        response.error = true
        response.data = error
        return response
        
    }

    
}

//Insert sintoms
async function insertSintoms(sintoms:string[],expedient_id:string):Promise<ResponseInterface>{
    let response:ResponseInterface = newResClassInstance.CreateNewResponse(false,[],false,'')
    try {

        let error = false
        sintoms.forEach(async (sintom:any) => {
            try {
                const [insert_sintom_result]:any = await pool.query('INSERT INTO sintomas (id,sintoma,id_expediente) VALUES (?,?,?)',[null,sintom,expedient_id])
                if (insert_sintom_result.insertId == 0) {
                    error = true
                }
            } catch (error) {
                console.log(`ERROR trying insert sintoms - ${error}`);
                error = true
            }

        })
        

        if (error) {
            response.message = 'Error trying to insert the sintoms'
            response.result = false
            response.error = true
        }

        response.message = 'Sintoms inserted successfuly'
        response.result = true
        response.error = false
        return response

    } catch (error) {
        response.message = 'Error trying insert the sintoms'
        response.result = false
        response.error = true
        response.data = error
        return response
        
    }

    
}

//Insert therapeutic modality
async function therapeuticModality(modality:any[],expedient_id:string):Promise<ResponseInterface>{
    let response:ResponseInterface = newResClassInstance.CreateNewResponse(false,[],false,'')
    try {

        const modality_option = modality[0]
        const modality_fundament = modality[1]
        let [insert_modality_result]:any = []
        switch (modality_option) {
            case 'TI':
                insert_modality_result = await pool.query('INSERT INTO modalidades_terapeuticas (id,ti,tf,tp,tg,otra,fundamento,id_expediente) VALUES (?,?,?,?,?,?,?,?)',[null,true,false,false,false,false,modality_fundament,expedient_id])
                break;
            case 'TF':
                insert_modality_result = await pool.query('INSERT INTO modalidades_terapeuticas (id,ti,tf,tp,tg,otra,fundamento,id_expediente) VALUES (?,?,?,?,?,?,?,?)',[null,false,true,false,false,false,modality_fundament,expedient_id])
                break;
            case 'TP':
                insert_modality_result = await pool.query('INSERT INTO modalidades_terapeuticas (id,ti,tf,tp,tg,otra,fundamento,id_expediente) VALUES (?,?,?,?,?,?,?,?)',[null,false,false,true,false,false,modality_fundament,expedient_id])
                break;      
                break;
            case 'TG':
                insert_modality_result = await pool.query('INSERT INTO modalidades_terapeuticas (id,ti,tf,tp,tg,otra,fundamento,id_expediente) VALUES (?,?,?,?,?,?,?,?)',[null,false,false,false,true,false,modality_fundament,expedient_id])
                break;             
            default:
                insert_modality_result = await pool.query('INSERT INTO modalidades_terapeuticas (id,ti,tf,tp,tg,otra,fundamento,id_expediente) VALUES (?,?,?,?,?,?,?,?)',[null,false,false,false,false,true,modality_fundament,expedient_id])
                break;     
        }

        if (insert_modality_result.insertId == 0) {
            response.message = 'Therapeutic modlitys wasnt insert'
            response.result = true
            response.error = false
            return response
        }


        response.message = 'Therapeutic modlitys inserted successfuly'
        response.result = true
        response.error = false
        return response

    } catch (error) {
        response.message = 'Error trying insert therapeutic modlitys'
        response.result = false
        response.error = true
        response.data = error
        console.log('ERROR - Error trying insert the therapeutics modalitys', error);
        
        return response
        
    }

    
}


//Insert diagnostic impresions with dcm and cie
async function diagnosticImpresionsDcmCie(diagnostics:any[],expedient_id:string):Promise<ResponseInterface>{
    let response:ResponseInterface = newResClassInstance.CreateNewResponse(false,[],false,'')
    try {

        let error = false
        diagnostics.forEach(async (diagnostic:any) => {
            try {
                let axis = diagnostic[0]
                let dcm = diagnostic[1]
                let cie = diagnostic[2]
                let transtorn = diagnostic[3]

                let [insert_diagnostic_result]:any = await pool.query('INSERT INTO impresiones_diagnosticas (id,eje,dcm,cie,transtorno,id_expediente) VALUES (?,?,?,?,?,?)',[null,axis,dcm,cie,transtorn,expedient_id])
                if (insert_diagnostic_result.insertId == 0) {
                    error = true
                }
            } catch (error) {
                console.log(`ERROR trying insert diagnostic impresions - ${error}`);
                error = true
            }

        })
        

        if (error) {
            response.message = 'Error trying to insert the diagnostic impresions'
            response.result = false
            response.error = true
        }

        response.message = 'Diagnostic impresions inserted successfuly'
        response.result = true
        response.error = false
        return response

    } catch (error) {
        response.message = 'Error trying insert the diagnostic impresions'
        response.result = false
        response.error = true
        response.data = error
        console.log('ERROR - Error trying insert the diagnostic impresions', error);
        return response
        
    }

    
}
export { insertExpedient,selectExpedients,selectExpedient,updateExpedients,deleteExpedient}