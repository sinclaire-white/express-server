import { Request, Response } from 'express';
import { pool } from '../../config/db';
import { userService } from './user.service';

// create user
 const createUser = async (req: Request, res: Response) => {
  const {name, email} = req.body;

  try{
    const result = await userService.createUser(name, email);
    res.status(201).json({
      success: false,
      message: "User created successfully",
      data: result.rows[0]
    })
  }
  catch(err:any){
    res.status(500).json({
      success: false,
      message: err.message
    })
  }
}

// get all users
const getAllUsers = async (req: Request, res: Response) => {
  try{
    const result = await userService.getAllUsers();

    res.status(200).json({
      success: true,
      message: "Users fetched successfully",
      data: result.rows
    })
  }
  catch(err:any){
    res.status(500).json({
      success: false,
      message: err.message
    })
  }
}

// get single user
const getSignleUser = async (req: Request, res: Response) =>{
  
      try{
        const result = await userService.getSignleUser(req.params.id as string);
    
        if(result.rows.length === 0){
          return res.status(404).json({
            success: false,
            message: "User not found"
          })
        }else{
          res.status(200).json({
            success: true,
            message: "User fetched successfully",
            data: result.rows[0]
          })
        }
      }
       catch(err:any){
        res.status(500).json({
          success: false,
          message: err.message
        })
      }
}

// update user
const updateUser = async (req:Request, res:Response)=>{
  try{
    const result = await userService.updateUser(req.params.id as string, req.body.name, req.body.email);
    
    if(result.rows.length === 0){
      return res.status(404).json({
        success: false,
        message: "User not found"
      })
    }else{
      res.status(200).json({
        success: true,
        message: "User fetched successfully",
        data: result.rows[0]
      })
    }
    
  }
  catch(err:any){
    res.status(500).json({
      success: false,
      message: err.message
    })
  }
}

export const userControllers = {
  createUser,
  getAllUsers,
    getSignleUser,
    updateUser,
}