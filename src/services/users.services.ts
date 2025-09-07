
import { log } from "console"
import {pool} from "../config/mysql_connection"
import { Res as ResponseInterface, ResClass} from "../interfaces/response/response"
import { Users } from "../interfaces/users/users"
import { UsersFilters } from "../interfaces/users/users.filters"
import { encrypt } from "../utils/bcrypt.handle"
import { Paginator } from "../interfaces/paginator/paginator.interface"

const newResClassInstance = new ResClass()

const insertUser = async (user: Users) : Promise<ResponseInterface> =>  {

    let response:ResponseInterface = newResClassInstance.CreateNewResponse(false,[],false,'')

    try {
        const {name,lastname,second_lastname,email,password,rol,status} = user
        
        //Evaluate if agents already exist
        const [select_agent]:any = await pool.query('SELECT * FROM usuarios WHERE correo = ?',[email])
        if (select_agent.length > 0) {
            response.error = false
            response.result = false
            response.message = 'Agent already exist'
            return response
        }

        //Encrypt the password and insert into the database
        const passHash = await encrypt(password); //Encrypt the pass
        const [insert_agent_result]:any = await pool.query('INSERT INTO usuarios (id,nombre,apellido_paterno,apellido_materno,rol,password,correo,estatus) VALUES (?,?,?,?,?,?,?,?)',[null,name,lastname,second_lastname,rol,passHash,email,status])
        if (!insert_agent_result.insertId) {
            response.error = true
            response.result = false
            response.message = 'Agent wasnt created'
            return response
        }
        response.error = false
        response.result = true
        response.message = 'Agent created successfuly'
        return response 
    } catch (error) {
        response.result = false
        response.message = 'An error occurred while trying to insert the agent'
        response.data = error
        return response 
    }
}

const selectUser = async (id:string) : Promise<ResponseInterface> =>  {

    let response:ResponseInterface = newResClassInstance.CreateNewResponse(false,[],false,'')

    try {
        const [select_agent_result]:any = await pool.query('SELECT * FROM usuarios WHERE id = ?',[id])
        if (select_agent_result.length == 0) {
            response.error = false
            response.result = false
            response.message = 'The agent does not exist'
            return response
        }
        response.error = false
        response.result = true
        response.message = 'Agent found successfuly'
        response.data = select_agent_result
        return response 
    } catch (error) {
        response.result = false
        response.message = 'An error occurred while trying to find the agent'
        response.data = error
        return response 
    }
}

const selectUsers = async (filters:UsersFilters | null,paginator:Paginator) : Promise<ResponseInterface> =>  {

    let response:ResponseInterface = newResClassInstance.CreateNewResponse(false,[],false,'')
    try {
        
        let [select_agents_result]:any = []
        switch (filters) {
            case null:
                [select_agents_result] = await pool.query(`SELECT * FROM usuarios u`)
                break;
        
            default:
                [select_agents_result] = await pool.query(`SELECT * FROM usuarios u WHERE u.id > 0 ${filters?.status} ${filters?.lastname} ${filters?.second_lastname} ${filters?.name}`)
                break;
        }
        if (select_agents_result.length == 0) {
            response.error = false
            response.result = false
            response.message = 'Do not exist agents'
            return response
        }
        response.error = false
        response.result = true
        response.message = 'Agents found'
        response.data = select_agents_result
        return response 
    } catch (error) {
        response.result = false
        response.message = 'An error occurred while trying to find the agents'
        response.data = error
        return response 
    }
}

const updateUser = async (user: Users,id:string) : Promise<ResponseInterface> =>  {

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

const deleteUser = async (id:string) : Promise<ResponseInterface> =>  {

    let response:ResponseInterface = newResClassInstance.CreateNewResponse(false,[],false,'')

    try {

        //Delete from agents table
        const [delete_agent_result]:any = await pool.query('DELETE FROM usuarios WHERE id = ?',[id])
        if (delete_agent_result.affectedRows == 0) {
            response.error = true
            response.result = false
            response.message = 'Agent wasent removed'
            return response
        }
        response.error = false
        response.result = true
        response.message = 'Agent removed successfuly'
        return response 
    } catch (error) {
        response.result = false
        response.message = 'An error occurred while trying to remove the agent'
        response.data = error
        return response 
    }
}


export { insertUser,selectUsers,selectUser,updateUser,deleteUser}