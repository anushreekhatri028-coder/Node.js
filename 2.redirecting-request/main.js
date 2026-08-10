const http=require ('http');
const fs=require('fs');

function requestListener (req,res){
    console.log(req.url, req.method, req.header);
    if (req.url==='/'){
        res.setHeader('Content-Type','text/html');
        res.write('<html>');
        res.write('<head><tittle>CompleteCoding </tittle></head>');
        res.write('<body><h1>Enter your details:</h1>');
        res.write('<form action="/submit-details" method="POST">');
        res.write('<input type="text" name = "username" placeholder="Enter your name"><br>' );
        res.write('<label for="male">Male</label>');
        res.write('<input type="radio" id ="male" name = "gender" value="male" />' ) ;       
        res.write('<label for="female">Female</label>');
        res.write('<input type="radio" id="female" name = "gender" value="female" />' );
        res.write('<br><input type="submit" value="submit">');
        res.write('</form');
        res.write('</body>');
        res.write('</html>');
        return res.end();
    }else if(req.url.toLowerCase()==="/submit-details" &&
          req.method=="POST"){
            fs.writeFileSync('user.txt','Anushree Khatri');
            res.statusCode=302;
            res.setHeader('Location' ,'/');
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