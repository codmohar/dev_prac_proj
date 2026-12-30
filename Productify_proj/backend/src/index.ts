// console.log("Hi world....Mohar");

// const num1: number = 5;
// const num2: number = 9;
// const num3: number =10;
// console.log(num1 + num2 -num3);

import express from "express";
import { env } from "./config/env";
import cors from "cors";
import { clerkMiddleware } from '@clerk/express';
import { User } from "./db/schema";
const app = express();

// const user:User={
//     id:"1",
//     name:"Mohar",
//     email:"[EMAIL_ADDRESS]"
    
// };
app.use(cors({ origin: env.front_url }));
app.use(clerkMiddleware());  //auth obj wilmbe attached to teh request
app.use(express.json()); //Parse json bodies 
app.use(express.urlencoded({
    extended: true                //parse sform data (HTML forms)
}))
app.get("/", (req, res) => {
    res.json(
        {
            message: "Hi Mohar",
            endpoints: {
                users: "/api/users",
                products: "/api/products",
                comments: "/api/comments"
            }
        }
    );
});

app.listen(env.port, () => console.log("Server is running in port :", env.port));