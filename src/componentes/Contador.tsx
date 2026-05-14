import React, { useState } from 'react'
import { useConter } from '../Hook/useConter';

export const Contador = () => {

  const { contador, operacion } = useConter();

  return (
    <>
      <h1>Contador</h1>
      <h1>{contador}</h1>
      <button
        className='p-2 bg-blue-500 rounded-xl w-10 mx-2 text-white '
        onClick={() => { operacion(1) }}>
        +
      </button>
      <button
        className='p-2 bg-blue-500 rounded-xl w-10 mx-2 text-white '
        onClick={() => { operacion(-1) }}>
        -
      </button>
    </>
  )
}
