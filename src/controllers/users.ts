import { Request,Response, query } from "express"
import { deleteUser, insertUser, selectUser, selectUsers, updateUser } from "../services/users.services";
import { Res as ResponseInterface } from "../interfaces/response/response";
import { handleHttp } from "../middelwares/error.handle";
import { Users,UsersFilters } from "../interfaces/users/users.filters";
import { Paginator } from "../interfaces/paginator/paginator.interface";
import { PaginatorClass } from "../utils/paginator.handle";
import { log } from "console";

const postUser = async ({body} : Request,res:Response) => {
    try {
        const responseItem:ResponseInterface = await insertUser(body);
        res.send(responseItem); 
    } catch (error) {
        handleHttp(res,'An error ocurred trying to create the user')
    }
}

const getUser = async ({params} : Request,res:Response) => {
    try {
        const {id} = params
        const responseItem:ResponseInterface = await selectUser(id);
        res.send(responseItem); 
    } catch (error) {
        handleHttp(res,'An error ocurred trying to get the user')
    }
}

const getUsers = async ({body,query} : Request,res:Response) => {
    
    try {
        let newUserFiltersInstance = new Users()
        let filters:(UsersFilters|null) = newUserFiltersInstance.createFilters(query)

        let newPaginatorInstance = new PaginatorClass()
        let paginator:Paginator = newPaginatorInstance.setPaginator(query)
        
        
        let responseItem:ResponseInterface = {
            error: false,
            result: false,
            data: undefined
        }
        if (filters == null) {
            responseItem = await selectUsers(null,paginator);
            res.send(responseItem); 
            

        }else{
            responseItem = await selectUsers(filters,paginator);
            res.send(responseItem); 
        }
    } catch (error) {
        handleHttp(res,'An error ocurred trying to get the users')
    }
}

const putUser = async ({body,params} : Request,res:Response) => {
    try {
        const {id} = params
        const responseItem:ResponseInterface = await updateUser(body,id);
        res.send(responseItem); 
    } catch (error) {
        handleHttp(res,'An error ocurred trying to update the user')
    }
}

const removeUser = async ({params} : Request,res:Response) => {
    try {
        const {id} = params
        const responseItem:ResponseInterface = await deleteUser(id);
        res.send(responseItem); 
    } catch (error) {
        handleHttp(res,'An error ocurred trying to update the user')
    }
}





export {postUser,getUser,getUsers,putUser,removeUser}