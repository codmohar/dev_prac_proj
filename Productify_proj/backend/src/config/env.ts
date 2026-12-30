import dotenv from 'dotenv';
dotenv.config({
    quiet: true    //for ignoring exta info
});
// import "dotenv/config"

export const env = {
    port: process.env.PORT,
    db_url: process.env.DB_URL,
    node_env: process.env.NODE_ENV,
    front_url: process.env.FRONT_URL,
    CLERK_PUBLISHABLE_KEY: process.env.CLERK_PUBLISHABLE_KEY,
    CLERK_SECRET_KEY: process.env.CLERK_SECRET_KEY
}