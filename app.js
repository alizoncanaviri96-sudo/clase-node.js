import {createClient } from '@supabase/supabase-js';
import express from 'express';
import detenv from 'dotenv';

dotenv.config();
const app = express();
// conexion con supabase 
console.log({url: process.env.SUPABASE_URL});
const supabase = createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_KEY,

);

console.log({supabase });


app.get('/', (req, res )=> {
    res.send('<h1>hola desde mi app con supabase</h1>' );

});

const PUERTO = 3001;

//obtener usuarios
app.get('/usuarios',async (req, res) => {
    // {data, error} =usuarios
    const {data, error} = await supabase.from('usuarios').select('*');
    console.log({data, error });
    if (error){
        return res.status(500).json({error:error.message})
    }
    res.json({data});
})

app.listen(PUERTO, ()=>{
    console.log('escuchamos la aplicacion http://localhost:${PUERTO} ');

});



