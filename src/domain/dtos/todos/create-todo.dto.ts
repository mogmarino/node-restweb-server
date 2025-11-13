

export class CreateTodoDto {

    constructor(
        public readonly task: string
    ){}  
    
    static create(props: {[key: string]: any}): [string, undefined] | [undefined, CreateTodoDto]{

        const { task } = props

        if(!task) return ['Field Task is required', undefined]


        return [undefined, new CreateTodoDto(task)]
    }
}