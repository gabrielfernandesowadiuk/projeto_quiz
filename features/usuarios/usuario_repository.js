import { database } from "../../config/database.js";

const criarUsuario =(usuario) =>{
    database.execute(`INSERT INTO ${}`)
}