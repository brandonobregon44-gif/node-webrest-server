import express, { Router } from 'express';
import path from 'node:path';
import { text } from 'node:stream/consumers';

interface Options{
    port:number;
    routes: Router;
    publicPath?: string;
}
export class Server{

    private app = express();
    private readonly port: number;
    private readonly publicPath:string;
    private readonly routes: Router;

    constructor(options: Options){
        const {port,routes ,publicPath = 'public'} = options;
        this.port = port;
        this.publicPath = publicPath;
        this.routes = routes;
    }   

    async start(){
        // console.log('Server running');

        //*Middlewares
        this.app.use(express.json());//acepta archivos json
        this.app.use(express.urlencoded({extended:true}));//acepta archivos x-www-urlencoded

        //* public folder
        // this.app.use(express.static('public'));
        this.app.use(express.static(this.publicPath));

        //*Routes
        this.app.use(this.routes);
        // this.app.get('/api/todos', (req, res ) =>{
            
        //     res.json([
        //         {id: 1, text: 'Comprar leche', createdAt: new Date()},
        //         {id: 2, text: 'Comprar pan', createdAt: null},
        //         {id: 3, text: 'Comprar mantequilla', createdAt: new Date()},
        //     ]);
        // });

        //*SPA
        this.app.get('/*splat', (req, res) =>{
            // console.log(req.url);
            // res.send('Hola mundo');
            // const indexPath = path.join(__dirname + '../../../public/index.html');
            const indexPath = path.join(__dirname + `../../../${this.publicPath}/index.html`);
            res.sendFile(indexPath);
            
        });

        // this.app.listen(3000, () =>{
        this.app.listen(this.port, () =>{
            // console.log(`Server running en el puerto ${3000}`);
            console.log(`Server running en el puerto ${this.port}`);
        });
    }

}