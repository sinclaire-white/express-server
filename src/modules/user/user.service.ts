import { pool } from '../../config/db';

// create user
const createUser = async (name: string, email: string) =>{
    const result = await pool.query(`
          INSERT INTO users (name, email) VALUES ($1, $2) RETURNING *
        `, [name, email]);

        return result;
}

// get all users
const getAllUsers = async () => {
   const result = await pool.query(
      `SELECT * FROM users`
    );

    return result;
}

// get user by id
const getSignleUser = async (id: string) => {
     const result = await pool.query(`
      SELECT * FROM users WHERE id = $1
    `, [id]);
    return result;
}

// update user
const updateUser = async (id:string, name:string, email:string)=>{
    const result =await pool.query(`
      UPDATE users SET name = $1, email = $2 WHERE id = $3 RETURNING *
    `, [name, email,id]);
    return result;
}

export const userService = {
    createUser,
    getAllUsers,
    getSignleUser,
    updateUser,

}