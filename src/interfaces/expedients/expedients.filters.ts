import { log } from "console"

export interface ExpedientsFiltersInterface {
    name: string
    lastname: string,
    second_lastname: string
}

export class ExpedientsFiltersClass {

    constructor(){
    }

    
    createFilters(query:any) : ExpedientsFiltersInterface|null {
                    
        if (query.filter == 'false') {
            return null
        }

        let filters:ExpedientsFiltersInterface = {
            name:'',
            lastname: '',
            second_lastname: '',
        }
    
        switch (query.name) {
            case '':
                break;
            default:
                filters.name = ` AND p.nombre = '${query.name}'`
                break;
        }
    
        switch (query.lastname) {
            case '':
                break;
            default:
                filters.lastname = `AND  p.apellido_paterno = '${query.lastname}'`
                break;
        }
    
        switch (query.second_lastname) {
            case '':
                break;
            default:
                filters.second_lastname = `AND  p.apellido_materno = '${query.second_lastname}'`
                break;
        }


    
        return filters
    }
}