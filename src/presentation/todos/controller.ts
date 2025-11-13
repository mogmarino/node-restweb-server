import { Request, Response } from "express";
import { prisma } from "../../data/postgres";
import { CreateTodoDto, UpdateTodoDto } from "../../domain/dtos";

const todos = [
    {id: 1, task: 'Do laundry', createdAt: new Date()},
    {id: 2, task: 'Clean the house', createdAt: null},
    {id: 3, task: 'Buy groceries', createdAt: new Date()}
];


export class TodosController {

    constructor() {}

    async getTodos(req: Request, res: Response) {

        const todos = await prisma.todo.findMany();
        res.json(todos)
    }

    async getTodoById(req: Request, res: Response) {
        const id = Number(req.params.id);
        if (isNaN(id)) return res.status(400).json({message: 'Invalid ID'});
        // const todo = todos.find(t => t.id === id);
        const todo = await prisma.todo.findFirst({where: {id}}); 

        (todo)
            ? res.json(todo)
            : res.status(404).json({message: `Todo with id ${id} not found`});
    }

    async createTodo(req: Request, res: Response) {

        const { task } = req.body
        const [error, createTodoDto] = CreateTodoDto.create(req.body)

        if(error) return res.status(400).json({message: error})

        // if(!task) return res.status(400).json({message: 'Field Task is required'})

       const todo = await prisma.todo.create({
        data: createTodoDto!
       })

        /* const newTask = {
            id: todos.length + 1,
            task,
            createdAt: nuconst ll
        }

        todos.push(newTask)
        */
        res.json(todo);
    }

    async updateTodo(req: Request, res: Response){
        const id = Number(req.params.id);
        const [error, updateTodoDto] = UpdateTodoDto.create({...req.body, id})
        if(error) return res.status(400).json({message: error})
        // if (isNaN(id)) return res.status(400).json({message: 'Invalid ID'});


        // const todo = todos.find(t => t.id === id)
        const todo = await prisma.todo.findFirst({where: { id }})
        if(!todo) return res.status(404).json({message: `Todo with id ${id} not found`})

        const { task, completedAt } = req.body
        if(!task) return res.status(400).json({message: 'Field task is required'})

        const updatedTodo = await prisma.todo.update({
            where: {id}, 
            data: updateTodoDto!.values
            // data: {task, completedAt: completedAt ? new Date(completedAt) : null}
        })

        // pasa por referencia 
      /*   todo.task = task || todo.task;
        const dateRegex = /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/;

        if (createdAt !== undefined && createdAt !== null && createdAt !== 'null') {
            if (typeof createdAt !== 'string' || !dateRegex.test(createdAt)) {
                return res.status(400).json({ message: 'Field createdAt must be in yyyy-mm-dd format or the string \"null\"' });
            }
        }
        (createdAt === 'null')
            ? todo.createdAt = null
            : todo.createdAt = new Date( createdAt || todo.createdAt) */

        res.json(updatedTodo)


    }

    async deleteTodo(req: Request, res: Response){
        const id = Number(req.params.id);
        if (isNaN(id)) return res.status(400).json({message: 'Invalid ID'});

        /* const todoIndex = todos.findIndex(t => t.id === id)
        if(todoIndex === -1) return res.status(404).json({message: `Todo with id ${id} not found`}) */
        const todo = await prisma.todo.findFirst({where: { id }})
        if(!todo) return res.status(404).json({message: `Todo with id ${id} not found`})

        const deletedTodo = await prisma.todo.delete({where: {id}})

        // todos.splice(todoIndex, 1);

        return res.status(200).json({todo, deletedTodo});

    }
}