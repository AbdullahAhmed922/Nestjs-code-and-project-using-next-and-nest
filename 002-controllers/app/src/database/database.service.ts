import { Injectable, OnModuleInit, OnApplicationShutdown } from '@nestjs/common';

@Injectable()
export class DatabaseService implements OnModuleInit, OnApplicationShutdown {
    private isConnected = false

    onModuleInit(){
    this.isConnected = true
    console.log('Database connected successfully')
    }
    onApplicationShutdown(signal:string){
        this.isConnected = false
        console.log(`Database disconnected successfully Signal ${signal}`)
    }

    getStatus(){
        return this.isConnected ? 'Connected' : 'Disconnected'
    }

}
