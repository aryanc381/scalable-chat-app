import { Server } from "socket.io";
import Redis from "ioredis";
import { hostname } from "os";

//@ts-ignore
const pub = new Redis("redis://127.0.0.1:6379");
//@ts-ignore
const sub = new Redis("redis://127.0.0.1:6379");

class SocketService {
    private _io: Server;
    constructor() {
        console.log('Socket Service Initialized.')
        this._io = new Server({
            cors: {
                allowedHeaders: ['*'],
                origin: '*'
            }
        });
        sub.subscribe('MESSAGES');
    }

    public initListeners() {
        console.log(`Init socket listeners...`);
        const io = this.io;
        io.on('connect', (socket) => {
            console.log('New socker connected ' + socket.id);

            socket.on('event:message', async ({message}: {message: string}) => {
                console.log(`New Message Received ` + message);
                await pub.publish('MESSAGES', JSON.stringify({ message }));
            })
        }); 
        sub.on('message', async (channel: any, message: any) => {
            if(channel === 'MESSAGES') {
                console.log('New message from redis:', message)
                io.emit('message', message);
            }
        });
    }

    get io() {
        return this._io
    }
}

export default SocketService;