function testMiddleware(req, res, next){

    if (req.headers.authorization == 23468) {
        next();
        
    }
    else{
        res.send("error")
    }
    
    
    
} 
module.exports = testMiddleware