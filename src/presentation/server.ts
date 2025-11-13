import express, { Router } from 'express';
import path from 'path';


interface Options {
    port: number;
    publicPath?: string;
    routes: Router
}

export class Server {

    private app = express();
    private readonly port: number;
    private readonly publicPath: string;
    private readonly routes: Router;


    constructor(options: Options){
        const {port, publicPath} = options;

        this.port = port;
        this.publicPath = publicPath || 'public';
        this.routes = options.routes;
        
    }

    async start(){


        // middlewares
        this.app.use(express.json()); //raw json
        this.app.use(express.urlencoded({extended: true})); // x-www-form-urlencoded

        // public folder
        this.app.use(express.static('public'));

        this.app.use(this.routes);


        // default route, similar al get '*', SPA
        this.app.use((req, res) => {
            const indexPath = path.join(__dirname, `../../${this.publicPath}/index.html`);
            res.sendFile(indexPath);
        });

        this.app.listen(this.port, () => {
            console.log(`server running on port ${this.port}`);
        })
    }
}

