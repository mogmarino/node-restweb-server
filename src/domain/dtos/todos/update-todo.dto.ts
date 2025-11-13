

export class UpdateTodoDto {

    constructor(
        public readonly id: number,
        public readonly task?: string,
        public readonly completedAt?: Date
    ){}  

    get values(){
        const returnObj: {[key: string]: any} = {}

        if(this.task) returnObj['task'] = this.task
        if(this.completedAt) returnObj['completedAt'] = this.completedAt
        
        return returnObj
    }
    
    static create(props: {[key: string]: any}): [string, undefined] | [undefined, UpdateTodoDto]{

        const { id, task, completedAt } = props
        let newCompletedAt = completedAt;

        if(!id || isNaN(Number(id))) return ['Field id is required and must be a number chupa pija', undefined]

        if(completedAt){
            newCompletedAt = new Date(completedAt)
            if(isNaN(newCompletedAt.getTime())){
                return ['Field completedAt must be a valid date pedazo de puto', undefined]
            }
        }

        if(!task) return ['Field Task is required', undefined]


        return [undefined, new UpdateTodoDto(id, task, newCompletedAt)]
    }
}