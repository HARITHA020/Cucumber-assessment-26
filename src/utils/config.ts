import dotenv from "dotenv";
dotenv.config({
    path: "env/basic.env"
});
export const config = {
    baseUrl: process.env.Base_URL!,
    registerURL:process.env.Register_URL!
};