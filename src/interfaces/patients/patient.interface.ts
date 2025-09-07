export interface PatientInterface {
    name: string,
    age: string,
    sex: 'M' | 'F' | 'O',
    lastname: string,
    second_lastname: string,
    ocupation: string | null,
    monthly_income: string | null,
    address: string | null,
    status: boolean,
    phone:string
}