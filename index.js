
let http= require('http')
let fs= require('fs')



let server= http.createServer(function (req, res){

   // File Path url 


   if(req.url=='/'){
    res.writeHead(200, {'content-type': 'text/html'})
    res.write('<h1>Well Come To Home</h1>')
    res.end()
   } else if(req.url=='/shop'){
    res.writeHead(200, {'content-type': 'text/html'})
    res.write('<h2>Well Come To Shop</h2>')
    res.end()

   }else if(req.url=='/about'){
    res.writeHead(200, {'content-type': 'text/html'})
    res.write('<h2>Well Come To About</h2>')
    res.end()
   }else if(req.url=='/contact'){
    res.writeHead(200, {'Content-type': 'text/html'})
    res.write('<h2>Well Cone To Contect</h2>')
    res.end()
   }

   // async file system  

   if(req.url=="/"){
      fs.readFile('index.html', (error, data)=>{
         res.writeHead(200, {'content-type':'text/html'})
      res.write(data)
      res.end()
      })



   // syne File System 

     let myData= fs.readFileSync('index.html')
         res.writeHead(200, {'content-type':'text/html'})
         res.write(myData)
         res.end()
     
         
      
      
   }


   //############################# file write system #######################################

   // async file write system 

   if(req.url=='/'){
      fs.writeFile('damo.text', 'Well Come To  the Node.js', function (error){
      if(error){
         res.writeHead(200, {'content-type':'text/html'})
      res.write('file write fail')
      res.end()
      }else{
      res.writeHead(200, {'content-type':'text/html'})
      res.write('file write success')
      res.end()
      }
       })
   }
   
      
//   sync file system 

fs.writeFileSync('titu.text', 'node.js write file')
   res.writeHead(200, {'content-type':'text/html'})
   res.write('success')
   res.end()

// ********************* File Rename Part Start 

// async rename file 

fs.rename('damo.text', 'newDamo.text', function(error){
   if(error){
      res.writeHead(200, {'content-type':'text/html'})
      res.write('rename file is fail')
      res.end()
   }else{
     res.writeHead(200, {'content-type':'text/html'})
      res.write('rename file is success')
      res.end() 
   }
})

// sync rename file system 

let error= fs.renameSync('damo.text', 'newDamo.text')

 if(error){
      res.writeHead(200, {'content-type':'text/html'})
      res.write('rename file is fail')
      res.end()
   }else{
     res.writeHead(200, {'content-type':'text/html'})
      res.write('rename file is success')
      res.end() 
   }


// ******************* File Delete Part Start 

// async file system 

fs.unlink('newDamo.text', function(error){
  if(error){
    res.writeHead(200, {'content-type': 'text/html'})
   res.write('file Error')
   res.end()
  }else{
    res.writeHead(200, {'content-type': 'text/html'})
   res.write('file success')
   res.end()
  }
})


// sync fil delete system 

let error=fs.unlinkSync('titu.text')
if(error){
   res.writeHead(200, {'content-type':'text/html'})
   res.write('file Delete fail')
   res.end()
}else{
   res.writeHead(200, {'content-type':'text/html'})
   res.write('file Delete success')
   res.end()
}

// File execFile Part Start 

// async file system 

fs.exists('titu.txt', function(result){
   if(result){
      res.end('file ache')
   }else{
      res.end('file nai')
   }
})

// sync file name start 

let result=fs.existsSync('titu.txt')
res.writeHead(200, { 'content-type': 'text/html' });
   if(result){
      res.end('true')

   }else{
      res.end('false')
   }

})

server.listen(3020)
console.log("server Run Success");

