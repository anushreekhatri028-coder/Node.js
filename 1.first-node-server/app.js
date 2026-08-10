const http=require ('http');

function requestListener (req,res){
    console.log(req.url, req.method, req.header);
    if (req.url==='/'){
        res.setHeader('Content-Type','text/html');
        res.write('<html>');
        res.write('<head><tittle>CompleteCoding </tittle></head>');
        res.write('<body><h1>WELCOME TO MAIN PAGE</h1></body>');
        res.write('</html>');
        return res.end();

    }else if(req.url==='/product'){
        res.setHeader('Content-Type','text/html');
        res.write('<html>');
        res.write('<head><tittle>CompleteCoding </tittle></head>');
        res.write('<body><h1>checkout products</h1></body>');
        res.write('</html>');
        return res.end();

    }
    res.setHeader('Content-Type','text/html');
    res.write('<html>');
    res.write('<head><tittle>CompleteCoding </tittle></head>');
    res.write('<body><h1>like</h1></body>');
    res.write('</html>');
    res.end();

    

} 
const server=http.createServer(requestListener);

const port=3001;

server.listen(port, ()=>{
    console.log(`Server running on address http://localhost:${port}`);
});