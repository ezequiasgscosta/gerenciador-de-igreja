'use client'
import {useState} from "react";

export default function Home() {
const email = 'adb'
const senha = '123'
const [botao1,setBotao1] = useState('Entrar')
const[botao2,setBotao2] = useState('Cadastrar')
const [textoLogin,setTextoLogin] = useState("Login")

const trocartextos = () => {
  if(textoLogin === 'Login') {
     setTextoLogin('Cadastro')
     setBotao 
    }else {
      setTextoLogin('Login')
  }}

  return (
         <main className="text-center h-screen flex flex-col items-center justify-center gap-10">
            <header>
            <h1>{textoLogin}</h1>
            </header>

            <section className="flex flex-col gap-4 items-center">
              
              <input type='text' name='email' placeholder="Digite seu email"
              className="border w-[150px] rounded"/>

              <input type='password' name='email' placeholder="Digite sua senha"
              className="border w-[150px] rounded"/>
            </section>

            <button
            className="border border-gray-500 bg-gray-100 w-[100px] rounded">
              {botao1}</button>
            
            <button onClick={trocartextos}
            className="border border-gray-500 bg-gray-100 w-[100px] rounded active:bg-blue-500">
              {botao2}</button>
         </main>
  );
}
