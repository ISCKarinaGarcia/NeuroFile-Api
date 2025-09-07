import { log } from "console";

export interface AgendFiltersInterface {
    start_date:string,
    end_date:string
    asistence:string,
}

export class AgendFiltersClass {

    constructor(){
    }

    
    createFilters(query:any): AgendFiltersInterface|null {
                    

        let filters:AgendFiltersInterface = {
            start_date: "",
            end_date: "",
            asistence:'',
        }
    
        switch (query.start_date) {
            case '':
                break;
            default:
                filters.start_date = ` AND c.fecha >= '${query.start_date}'`
                break;
        }
    
        switch (query.end_date) {
            case '':
                break;
            default:
                filters.end_date = `AND  c.fecha <= '${query.end_date}'`
                break;
        }

        
        switch (query.asistence) {
            case 'pendiente':
                filters.asistence = `AND  c.asistencia = -1`
                break;
            case 'con asistencia':
                filters.asistence = `AND  c.asistencia = 1`
                break;
            case 'sin asistencia':
                filters.asistence = `AND  c.asistencia = 0`
                break;
            default:
                filters.asistence = ``
                break;
        }
    
        return filters
    }
}