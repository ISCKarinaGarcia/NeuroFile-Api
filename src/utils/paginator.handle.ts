import { log } from "console";
import { Paginator } from "../interfaces/paginator/paginator.interface";
import { off } from "process";



export class PaginatorClass {


    setPaginator(query:any) :Paginator {
        
        query.length = parseInt(query.length)
        query.pageSize = parseInt(query.pageSize)
        query.pageIndex = parseInt(query.pageIndex)


        let paginator:Paginator = {
            length: query.length,
            pageSize: query.pageSize,
            pageIndex: query.pageIndex,
            limit: 1,
            offset: 0
            
        }


        return paginator


    }

}
