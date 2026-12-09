import { users,todos } from '../db/schema.js';
import db from '../config/db.config.js';
import encryptPassword from '../utils/hashPassword.js';
import { generateToken } from '../utils/secure.js';
import { eq } from 'drizzle-orm';
import bcrypt from 'bcryptjs';

export const regUser = async (req, res) => {
    try {
        const { name, email, password, age } = req.body;
        
        if (!name || !email || !password || age === undefined || age === null) {
            return res.status(400).json({
                msg: "Something is missing!"
            });
        }
  
        const existingUser = await db
            .select()
            .from(users)
            .where(eq(users.email, email));

        if (existingUser.length > 0) {
            return res.status(409).json({
                msg: "User already exists!"
            });
        }
 
        const HPassword = await encryptPassword(password);        
        const newUser = await db.insert(users).values({
            name,
            email,
            password: HPassword,
            age
        }).returning({
            id: users.id,
            name: users.name,
            email: users.email
        });

        return res.status(201).json({
            msg: "User registered successfully!",
            user: newUser[0]
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            msg: "Internal server error!"
        });
    }
};


export const login= async (req,res)=>{
    try{
        const {email,password}= req.body;
        if(!email || !password){
            return res.status(400).json({
                msg:"Email and Password require!"
            })
        }
        const user = await db.select().from(users).where(eq(users.email,email));
        if(user.length===0){
            return res.status(401).json({
                msg:"Invalid user or Password!"
            })
        }
        const isPassword= await bcrypt.compare(
            password,
            user[0].password
        )

        if(!isPassword){
            return res.status(401).json({
                msg:"Invalid email or Password!"
            })
        }
        const token= generateToken(user[0].id)
        return res.status(200).json({
            msg:'Login Successfull',
            token,
            user:{
                id:user[0].id,
                email:user[0].email,
                name:user[0].name
            }
        })
    }catch(error){
        console.log(error)
        return res.status(500).json({
            msg:"Internal server error!"
        })
    }
}


export const userDashboard = async(req,res)=>{
    try{
        const userid= req.user?.userId;
        if(!userid){
            return res.status(401).json({
                msg:"Autherntication failed!"
            })
        }
        const usertasks= await db.select().from(todos).where(eq(todos.userId,userid))
        const user=await db.select({
            id:users.id,
            name:users.name,
            email:users.email,
            age:users.age
        }).from(users).where(eq(users.id,userid))
        return res.status(200).json({
            msg:"User dashboard!",
            usertasks,
            user

        })


    }catch(error){
        console.log(error)
        return res.status(500).json({
            msg:'Something went wrong!'
        })
    }
}