import { log } from "console";
import { pool } from "../config/mysql_connection";
import { Auth as AuthInterface } from "../interfaces/auth/auth";
import { Res as ResponseInterface,ResClass } from "../interfaces/response/response";
import { encrypt, verfied } from "../utils/bcrypt.handle";
import { generateToken } from "../utils/jwt.handle";

const loginService = async ({email,password}:AuthInterface) : Promise<ResponseInterface> => {
    const newResInstance =  new ResClass()
    let response:ResponseInterface = newResInstance.CreateNewResponse(false,[],false,'')
    try {

        //Verify is user exist
        const checkIs = await getUserByEmail(email)
        if (!checkIs){
            response.result = false
            response.error = false
            response.data = []
            response.message = 'User not found'
            return response
        }

        if (checkIs.estatus == 0){
            response.result = false
            response.error = true
            response.data = 'ERROR-USER_DESACTIVATED'
            response.message = 'Usuario desactivado'
            return response
        }

        //Verify is password is correct
        const passwordHash = checkIs.password; //Password encriptada desde BDD
        const isCorrect = await verfied(password,passwordHash);
        if(!isCorrect) {
            response.result = false
            response.error = true
            response.data = []
            response.message = 'Password incorrect'
            return response

        }   

        //Generate token user
        const token = generateToken(checkIs.email);
        const data = {
            token,
            user: {
                id: checkIs.id,
                nombre: checkIs.nombre,
                apellido_paterno: checkIs.apellido_paterno,
                apellido_materno: checkIs.apellido_materno,
                rol: checkIs.rol,
    
    
    
            }

        }
        
        response.result = false
        response.error = false
        response.data = data
        response.message = 'Loged successfuly'
        return response


    } catch (error) {
        response.result = false
        response.error = true
        response.data = error
        response.message = 'An error ocurred trying to login'
        return response
    }

}

const verifyUserExistService = async (email:string) : Promise<ResponseInterface> => {
    const newResInstance =  new ResClass()
    let response:ResponseInterface = newResInstance.CreateNewResponse(false,[],false,'')
    try {


        let user = await getUserByEmail(email)
        if (!user) {
            response.result = false
            response.error = false
            response.message = 'User dosent exist'
            return response
        }

        if (user.estatus == 0) {
            response.result = false
            response.error = true
            response.message = 'Usuario inactivo'
            return response
        }

        response.result = true
        response.error = false
        response.data = user
        response.message = 'User exist'
        return response


    } catch (error) {
        response.result = false
        response.error = true
        response.data = error
        response.message = 'An error ocurred trying to verify the user'
        return response
    }

}

const setPasswordService = async (password:string,id:string) : Promise<ResponseInterface> => {
    const newResInstance =  new ResClass()
    let response:ResponseInterface = newResInstance.CreateNewResponse(false,[],false,'')
    try {

        const passHashed = await encrypt(password) //Hashing the new password
        let [set_password_result]:any = await pool.query('UPDATE usuarios SET password = ? WHERE id = ?',[passHashed,id])
        
        if (set_password_result.affectedRows < 1) {
            response.result = false
            response.error = false
            response.message = 'Password wasnt updated'
            return response
        }

        response.result = true
        response.error = false
        response.message = 'Password updated'
        return response


    } catch (error) {
        response.result = false
        response.error = true
        response.data = error
        response.message = 'An error ocurred trying to update the password'
        return response
    }

}

async function getUserByEmail(email:string){
    try {
        const [rows]:any =  await pool.query("SELECT * FROM usuarios WHERE correo = ?" , [email])
        return rows[0]
    } catch (error) {
        console.log(`Error trying to verify if agent exist - ${error}`);
        
    }

   
}

export {loginService,verifyUserExistService,setPasswordService};