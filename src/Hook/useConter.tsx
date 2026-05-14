import React, { useState } from 'react'

export const useConter = () => {
  const [contador, setContador] = useState(0);

  const operacion = (valor: number) => {
    setContador(contador + valor)
  }

  return {
    contador: contador,
    operacion: operacion,
  }
}
