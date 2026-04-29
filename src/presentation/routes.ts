import { Router } from "express";
// import { TodosController } from "./todos/controller";
import { TodoRoutes } from "./todos/routes";



export class AppRoutes{

    static get routes(): Router{

        const router = Router();
        // const todoController = new TodosController();

        // router.get('/api/todos', (req, res ) =>{
            
        //     res.json([
        //         {id: 1, text: 'Comprar leche', createdAt: new Date()},
        //         {id: 2, text: 'Comprar pan', createdAt: null},
        //         {id: 3, text: 'Comprar mantequilla', createdAt: new Date()},
        //     ]);
        // });
        //   router.get('/api/todos', todoController.getTodos);
          router.use('/api/todos', TodoRoutes.routes);



        return router;


    }



}