import * as React from 'react';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import IconButton from '@mui/material/IconButton';
import BotonEliminar from './BotonEliminar'
import BotonEditar from './BotonEditar'
import BotonAgregar from './BotonAgregar'


function createData(name, calories, fat, carbs, protein) {
  return { name, calories, fat, carbs, protein };
}

const rows = [
  createData('Schirley Valderas', 22125097-0, "A", 18, ),
  createData('Diego Ramirez', 21664476-9, "A", 19,),
  createData('Camila Monsalves', 22997567-9, "A", 18),
  createData('Annais samir', 21667843-0, "A", 19, ),
  createData('Ginger bernard', 21338925-6, "A", 20, ),
];

export default function TablaAlumnos() {
  return (
    <TableContainer component={Paper}>
      <Table sx={{ minWidth: 650 }} aria-label="simple table">
        <TableHead>
          <TableRow>
            <TableCell>Nombre Alumnos </TableCell>
            <TableCell align="right">Rut</TableCell>
            <TableCell align="right">Curso</TableCell>
            <TableCell align="right">Edad</TableCell>
            <TableCell align="right">Acciones</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row) => (
            <TableRow
              key={row.name}
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell component="th" scope="row">
                {row.name}
              </TableCell>
              <TableCell align="right">{row.calories}</TableCell>
              <TableCell align="right">{row.fat}</TableCell>
              <TableCell align="right">{row.carbs}</TableCell>
              <TableCell align="right">
                <IconButton aria-label="delete">

                 <BotonEliminar />
                 <BotonEditar />
                </IconButton>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}