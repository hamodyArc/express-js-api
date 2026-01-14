import express, { type Request, type Response } from 'express';
import console = require('node:console');
import userRoutes from "./routes/user.routes"
import { createUser } from './controllers/user.controller';

export const createApp = () => {
    const app = express();

    app.use(express.json())

    app.use("/api/users", userRoutes)
    app.use("/createUser", createUser)

    app.get("/health", (req: Request, res:Response) => {
        res.status(200).json({status: "ok", timestamp: new Date().toISOString()

});
    }); 
    return app;
};