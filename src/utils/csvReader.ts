import fs from "fs";
import path from "path";
import { parse } from "csv-parse/sync";

export interface RegisterUser {
    firstname: string;
    lastname: string;
    password: string;
    confirm: string;
}

export function readRegisterData(): RegisterUser[] {

    const filePath = path.join(process.cwd(),"src/test-data/Register.csv");
    const fileContent = fs.readFileSync(filePath, "utf8");

    return parse(fileContent, {
        columns: true,
        skip_empty_lines: true,
        trim: true
    }) as RegisterUser[];

}