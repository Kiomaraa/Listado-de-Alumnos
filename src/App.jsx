import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { ComponenteBoton } from './ComponenteBoton'
import BotonBasico from './BotonBasico'
import TablaAlumnos from './TablaAlumnos'
import BotonEliminar from './BotonEliminar'
import BotonAgregar from './BotonAgregar'

function App() {

  return (
    <div>
      <h1>Lista de Alumnos</h1>
      <BotonAgregar />
      <TablaAlumnos/>
    </div>
  )
}

export default App
