import {todos} from '../db/schema.js'
import db from '../config/db.config.js';
import { and,eq } from 'drizzle-orm';

export const createTodo = async (req,res)=>{
    try{
        const userid= req.user?.userId;
        if(!userid){
            return res.status(401).json({
                msg:"Authentication failed!"
            })
        }
        const {des}= req.body
        if(!des){
            return res.status(400).json({
                msg:"Todo not found!"
            })
        }
        const [newTask] = await db.insert(todos).values({
            userId:userid,
            description:des,
        }).returning({
            id:todos.id,
            des:todos.description
        })

        return res.status(201).json({
            msg:"Task created successfully!",
            task:newTask
        })
    }catch(error){
        console.log(error)
        return res.status(500).json({
            msg:'Something went wrong!'
        })
    }
}

export const updateTodo = async (req,res)=>{
    try{
        const userid= req.user?.userId;
        if(!userid){
            return res.status(401).json({
                msg:'Authentication failed!'
            })
        }
        const todoId= Number(req.params.id);
        if(!Number.isInteger(todoId) || todoId <=0){
            return res.status(400).json({
                msg:"Invalid Todo Id!"
            })
        }
        const {des,status}=req.body;
        const updates={}

       const [updatedTask]= await db.update(todos).set({
        description:des,
        status

       }).where((
        and(eq(todos.id,todoId),eq(todos.userId,userid)))
       ).returning();

       if(!updateTodo){
        return res.status(400).json({
            msg:"Todo is not found!"
        })
       }

       return res.status(200).json({
      msg: "Todo updated successfully!",
      task: updatedTask
    });

    }catch (error) {
    console.log(error);
    return res.status(500).json({
      msg: "Something went wrong!"
    });
}
}

export const completeTodo = async (req, res) => {
  try {
    const userid = req.user?.userId;

    if (!userid) {
      return res.status(401).json({
        msg: "Authentication failed!"
      });
    }

    const todoId = Number(req.params.id);

    if (!Number.isInteger(todoId) || todoId <= 0) {
      return res.status(400).json({
        msg: "Invalid Todo Id!"
      });
    }

    const result = await db.update(todos)
      .set({ status: "completed" })
      .where(
        and(
          eq(todos.id, todoId),
          eq(todos.userId, userid)
        )
      )
      .returning();

    if (result.length === 0) {
      return res.status(404).json({
        msg: "Todo not found!"
      });
    }

    return res.status(200).json({
      msg: "Task completed successfully!",
      todo: result[0]
    });

  } catch (error) {
    console.log(error);
    return res.status(500).json({
      msg: "Something went wrong!"
    });
  }
};


export const delTodo = async (req,res)=>{
    try{
        const userid= req.user?.userId;
        if(!userid){
            return res.status(401).json({
                msg:'Authentication failed!'
            })
        }
        const todoId= Number(req.params.id);
        if(!Number.isInteger(todoId) || todoId <=0){
            return res.status(400).json({
                msg:"Invalid Todo Id!"
            })
        }
        

       const [deletedTask]= await db.delete(todos).where((
        and(eq(todos.id,todoId),eq(todos.userId,userid)))
       ).returning();

       if(!deletedTask){
        return res.status(400).json({
            msg:'Todo not found!'
        })
       }

       return res.status(200).json({
      msg: "Todo deleted successfully!",
      task:deletedTask
      
    });

    }catch (error) {
    console.log(error);
    return res.status(500).json({
      msg: "Something went wrong!"
    });
}
}