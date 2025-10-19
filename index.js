import express from 'express';
import mongoose_connection from './db/connection.js';
import users from './model/users.js';
import comments from './model/comments.js';
import login from './model/login.js';
import cors from 'cors';

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

await mongoose_connection(); // ensure DB is connected

app.get('/api/users', async (req, res) => {
    try {
        const allusers = await users.find({});
        let cleanUsers = [];
        for (let i = 0; i < allusers.length; i++) {
            const { _id, __v, ...other } = allusers[i].toObject();
            cleanUsers.push(other);
        }
       
        res.json(cleanUsers);
    } catch (err) {
        console.error("Error in /api/users:", err);
        res.status(500).json({ error: err.message });
    }
});
app.get('/api/comments', async (req, res) => {
    try {
        const allComments = await comments.find({});
        let cleanComments = [];
        for (let i = 0; i < allComments.length; i++) {
            const { _id, __v, ...other } = allComments[i].toObject();
            cleanComments.push(other);
        }
        
        res.json(cleanComments);
    } catch (err) {
        console.error("Error in /api/comments:", err);
        res.status(500).json({ error: err.message });
    }
});
app.post('/api/register', async (req, res) => {
  try {
    const {name,email, password } = req.body;

   
    const existingUser = await login.findOne({ email });

    if (!existingUser) {
  
      const newUser = new login({ email, name, password });
      await newUser.save();
      res.status(200).json({ message: 'Account created successfully' });
    } else {
     
      res.status(400).json({ message: 'Email already exists' });
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Internal Server Error', error: err.message });
  }
});
app.post('/api/login',async (req,res)=>{
    const {email,password}=req.body;
    const user=await login.findOne({email});
    
    if(user && user.password==password){
        res.status(200).json({ message: "successFully login!!" });
       
        
    }else{
        res.status(400).json({ message: "Check for email and password !!" });
    }

})

app.get('/', (req, res) => {
    return res.send('Hello World!');
});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
