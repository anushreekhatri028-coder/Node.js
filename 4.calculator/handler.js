const {sumRequestHandler}=require('./sum');

const requestHandler=(req,res)=>{
    console.log(req.url,req.method);

    if(req.url==='/'){
        res.setHeader('Content-Type','text/html');
        res.write('<html>');
        res.write('<head><tittle>Calculator </tittle></head>');
        res.write('<body><h1>WELCOME TO CALCULATOR</h1>');
        res.write('<a href="/calculator">Go To Calculator</a>');
        res.write('</body>');
        res.write('</html>');
        return res.end();
    }else if(req.url.toLowerCase()==='/calculator'){
        res.setHeader('Content-Type','text/html');
        res.write('<html>');
        res.write('<head><tittle>Calculator </tittle></head>');
        res.write('<body><h1>HERE IS THE CALCULATOR</h1>');
        res.write('<form action="/calculate-result" method="POST">');
        res.write('<input type="text" placeholder="First Num" name="first"/>');
        res.write('<input type="text" placeholder="Second Num" name="second"/>');
        res.write('<input type="submit" value="sum"/>');
        res.write('</form>');
        res.write('</body>');
        res.write('</html>');
        return res.end();


    }else if(req.url.toLowerCase()==='/calculate-result' && req.method==='POST'){
        return sumRequestHandler(req,res);


    }
    res.setHeader('Content-Type','text/html');
    res.write('<html>');
    res.write('<head><tittle>Calculator </tittle></head>');
    res.write('<body><h1>404 page does not exit</h1>');
    res.write('<a href="/">Go To Home</a>');
    res.write('</body>');
    res.write('</html>');
    return res.end();

};

exports.requestHandler=requestHandler;