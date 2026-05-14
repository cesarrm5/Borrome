import React from 'react'

export const BasicFunction = () => {
  type Funcion = (texto: String)=> String; 
  const suma = (a:number,b:number, funcion:Funcion): string=>{
    let c = 0;    
    c = a + b 
    funcion(String(c))
    return String(c)
  } 

  const imprimir = (texto)=>{
    console.log("Mi texto a imprimir es:" + texto)
  }
  imprimir("hola Mundo")

  console.log("suma con parentesis")
  console.log(suma(2,6,imprimir))
  console.log("suma sin parentesis")
  console.log(suma)
  return (
    <>
    <h1 class ="text-4xl">Titulo 2</h1>
    <h2 class="text-3xl font-bold underline"> Mi Función</h2> 
    <pre class = "font-serif" >La suma de 2 + 2 = {suma(2,2,imprimir)}</pre>   
    </>
  )
}
