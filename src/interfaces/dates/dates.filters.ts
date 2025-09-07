export interface DatesFiltersInterface {
    start_date:string,
    end_date:string
    filter: string
}

export class DatesFiltersClass {

    constructor(){
    }

    
    createFilters(query:any): DatesFiltersInterface|null {
                    
        if (query.filter == 'false') {
            return null
        }

        let filters:DatesFiltersInterface = {
            start_date: "",
            end_date: "",
            filter: ''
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
    
        return filters
    }
}