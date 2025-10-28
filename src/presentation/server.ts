import express from 'express';
import path from 'path';


interface Options {
    port: number;
    publicPath?: string;
}

export class Server {

    private app = express();
    private readonly port: number;
    private readonly publicPath: string;


    constructor(options: Options){
        const {port, publicPath} = options;

        this.port = port;
        this.publicPath = publicPath || 'public';
        
    }

    async start(){

        // public folder
        this.app.use(express.static('public'));

        // default route, similar al get '*'
        this.app.use((req, res) => {
            const indexPath = path.join(__dirname, `../../${this.publicPath}/index.html`);
            res.sendFile(indexPath);
        });

        this.app.listen(this.port, () => {
            console.log(`server running on port ${this.port}`);
        })
    }
}