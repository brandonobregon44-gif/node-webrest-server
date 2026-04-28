import express from 'express';
import path from 'node:path';

interface Options{
    port:number;
    publicPath?: string;
}
export class Server{

    private app = express();
    private readonly port: number;
    private readonly publicPath:string;

    constructor(options: Options){
        const {port, publicPath = 'public'} = options;
        this.port = port;
        this.publicPath = publicPath;
    }   

    async start(){
        // console.log('Server running');

        //* public folder
        // this.app.use(express.static('public'));
        this.app.use(express.static(this.publicPath));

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