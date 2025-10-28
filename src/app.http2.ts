import http2 from 'http2';
import fs from 'fs';

// codigo entrevista 1
/* console.log('inicio');
Promise.resolve().then(() => {
    setTimeout(() => {
        console.log('timeout1');
    }, 0);
    console.log('promesa1');
})
console.log('fin');
 */

// codigo entrevista 2 - pregunta de async await, detectar error
/* (async () => {
    async function async1() {
        try {
            return Promise.resolve('async1');
        } catch (error) {
            return console.error(error);
        }finally {
            console.log('final async1');
        }
    }

    await async1();
})()
 */

// que son workers - otra pregunta de entrevista

const server = http2.createSecureServer({
    key: fs.readFileSync('./certs/server.key'),
    cert: fs.readFileSync('./certs/server.crt')
},(req, res) => {

    console.log(req.url);

    // serverside rendering
   /*  res.writeHead(200,{'Content-Type':'text/html'});
    res.write(`<h1>URL request: ${req.url}</h1>`);
    res.end(); */

    // API REST
   /*  const data = {name: 'Marina', age: 30, city: 'Buenos Aires'};
    res.writeHead(200,{'Content-Type':'application/json'});
    res.end(JSON.stringify(data)); */

    
    if(req.url === '/' || req.url === '/home'){
        
        const htmlFile = fs.readFileSync('./public/index.html','utf-8');
        res.writeHead(200,{'Content-Type':'text/html'});
        res.end(htmlFile);
        return
    }
    /* else{
        res.writeHead(404,{'Content-Type':'text/html'});
        res.end('<h1>404 Not Found</h1>');
    } */

    if(req.url?.endsWith('.js')){
        res.writeHead(200,{'Content-Type':'application/javascript'});
    }else if(req.url?.endsWith('.css')){
        res.writeHead(200,{'Content-Type':'text/css'});
    }

    if(req.url?.endsWith('.js') || req.url?.endsWith('.css')){
        const content = fs.readFileSync(`./public${req.url}`,'utf-8');
        res.end(content);
    }
    
});

server.listen(5000, () => {
    console.log('server running on port 5000');
});
