import { Request, Response } from "express";

const todos = [
    {id: 1, task: 'Do laundry', createdAt: new Date()},
    {id: 2, task: 'Clean the house', createdAt: null},
    {id: 3, task: 'Buy groceries', createdAt: new Date()}
];


export class TodosController {

    constructor() {}

    getTodos(req: Request, res: Response) {
        res.json(todos)
    }

    getTodoById(req: Request, res: Response) {
        const id = Number(req.params.id);
        if (isNaN(id)) return res.status(400).json({message: 'Invalid ID'});
        const todo = todos.find(t => t.id === id);

        (todo)
            ? res.json(todo)
            : res.status(404).json({message: `Todo with id ${id} not found`});
    }

    createTodo(req: Request, res: Response) {

        const { task } = req.body

        if(!task) return res.status(400).json({message: 'Field Task is required'})

        const newTask = {
            id: todos.length + 1,
            task,
            createdAt: null
        }

        todos.push(newTask)

        res.json(newTask);
    }

    updateTodo(req: Request, res: Response){
        const id = Number(req.params.id);
        if (isNaN(id)) return res.status(400).json({message: 'Invalid ID'});

        const todo = todos.find(t => t.id === id)
        if(!todo) return res.status(404).json({message: `Todo with id ${id} not found`})

        const { task, createdAt } = req.body
        // if(!task) return res.status(400).json({message: 'Field task is required'})

        // pasa por referencia 
        todo.task = task || todo.task;
        const dateRegex = /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/;

        if (createdAt !== undefined && createdAt !== null && createdAt !== 'null') {
            if (typeof createdAt !== 'string' || !dateRegex.test(createdAt)) {
                return res.status(400).json({ message: 'Field createdAt must be in yyyy-mm-dd format or the string \"null\"' });
            }
        }
        (createdAt === 'null')
            ? todo.createdAt = null
            : todo.createdAt = new Date( createdAt || todo.createdAt)

        res.json(todo)


    }

    deleteTodo(req: Request, res: Response){
        const id = Number(req.params.id);
        if (isNaN(id)) return res.status(400).json({message: 'Invalid ID'});

        const todoIndex = todos.findIndex(t => t.id === id)
        if(todoIndex === -1) return res.status(404).json({message: `Todo with id ${id} not found`})

        todos.splice(todoIndex, 1);

        return res.status(204).end();

    }
}