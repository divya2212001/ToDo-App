import express from 'express';
import mongoose from 'mongoose';

interface App_interface{
    startServer():void;
    connectDatabase():void;
    initializeRoutes():void;

}

export class App implements App_interface {
    port:number;
    app:express.Application;
    constructor(){
        this.port=4000;
        this.app=express();
        this.startServer();
        this.initializeRoutes();
        this.connectDatabase();
    }

    startServer():void{
        this.app.listen(this.port,()=>{
            console.log("Server started")
        })
        // console.log("Server started")
    };
    
    // Promise<void> default - either we can keep or remove 
    async connectDatabase():Promise<void>{
        try{
            await mongoose.connect("")
            console.log("database connected")
        }catch(err){
            console.log("url not found")
        }

    };
    initializeRoutes():void{
        console.log("routes intialised")
    };
    
}