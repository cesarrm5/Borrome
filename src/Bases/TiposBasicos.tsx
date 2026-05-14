import React from 'react'

export const TiposBasicos = () => {
    
    const nombre:String = 'Cesar';
    const materia: String = 'Calculo';
    const Calificacion: Number = 90;
    const isAprobado : Boolean = false; 

    return (
        <>
            <div>TiposBasicos</div>
            <h1>El alumno {nombre} obtuvó una calificación 
                de {`${Calificacion}`} en la materia de {materia}</h1>
            {isAprobado? 
            <h1>El alumno esta aprobado</h1> : 
            <h1>El alumno no Acredita</h1>}
        </>
  )
}
