import type { Request, Response } from "express";

export const getUsers = async (req: Request, res: Response) => {
    const users = [{
        id: 1,
        name:"Dexter Morgan"
    },
    {
        id:2,
        name: "Billy Butcher"
    }];

    res.status(200).json(users)
}

export const createUser = async (req: Request, res: Response) => {
    return res.status(200).json("Created successfully")
}