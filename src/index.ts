import server from "./server";



const port = process.env.port || 4000; 


server.listen(port, () =>{
    console.log('Server is running on port', port);
})