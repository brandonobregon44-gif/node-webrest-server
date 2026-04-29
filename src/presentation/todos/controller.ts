import { Request, Response } from "express";



const todos = [
    {id: 1, text: 'Comprar leche', createdAt: new Date()},
    {id: 2, text: 'Comprar pan', createdAt: null},
    {id: 3, text: 'Comprar mantequilla', createdAt: new Date()},
];

export class TodosController{

    constructor(){}

    public getTodos = (req:Request, res:Response ) =>{
            
            // res.json([//se cambio a constante
            //     {id: 1, text: 'Comprar leche', createdAt: new Date()},
            //     {id: 2, text: 'Comprar pan', createdAt: null},
            //     {id: 3, text: 'Comprar mantequilla', createdAt: new Date()},
            // ]);
            return res.json(todos);
    }

    public getTodoById = (req:Request, res:Response ) =>{
        // const id = req.params.id;
        // const id = +req.params.id;//no funcionó
        const id =Number(req.params.id);
        if(isNaN(id)) return res.status(400).json({error: 'ID argumento no es un número'});
        // console.log(id, 10);
        // res.json({id});
        const todo = todos.find(todo => todo.id === id);

        (todo)
            ? res.json(todo)
            : res.status(404).json({error: `TODO con el id ${id} no encontrado`});

    };

    public createTodo = (req:Request, res:Response )=>{
        const {text} = req.body;
        if(!text) return res.status(400).json({error: 'La propiedad texto es requerida'});

        const newTodo = {
            id: todos.length + 1,
            text: text,
            createdAt: null
        }
        // const body = req.body;
        // todos.push(body);
        todos.push(newTodo);
 
        res.json(newTodo);
    };

    public updateTodo = (req:Request, res:Response)=>{

        const id = Number(req.params.id);
        if(isNaN(id)) return res.status(400).json({error: 'ID argumento no es un número'});
        
        const todo = todos.find(todo => todo.id === id);
        if(!todo) return res.status(404).json({error:`Todo con el id ${id} no encontrado`});

        const {text, createdAt} = req.body;
        // if(!text) return res.status(400).json({error: 'La propiedad texto es requerida'});


        // todo.text = text;
        todo.text = text || todo.text;
        (createdAt === 'null')
            ? todo.createdAt = null
            : todo.createdAt = new Date(createdAt || todo.createdAt);
     
        res.json(todo);
    }

    public deleteTodo = (req:Request, res:Response) =>{

        const id = Number(req.params.id);
        const todo = todos.find(todo => todo.id === id);
        if(!todo) return res.status(404).json({error: `Todo con el id ${id} no encontrado`});
    
        todos.splice(todos.indexOf(todo), 1);
        res.json(todo);
    }

}