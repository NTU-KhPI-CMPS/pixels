import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material'

export default function Grid({ schema, data, onRowClick }) {

  function formatCell(cell) {
    if (typeof cell !== 'number') {
      return cell
    }

    const rounded = cell.toFixed(3)
    return rounded.replace(/0*$/, '').replace(/[.]$/, '.0')
  }

  const heading = schema.map((column) => {
    return (
      <TableCell key={column.name}>
        {column.name}
      </TableCell>
    )
  })

  const rows = data.map((row, id) => {
    const columns = schema.map((column) => {
      return (
        <TableCell key={`${id}-${column.key}`}>
          {formatCell(column.mapper ? column.mapper(row) : row[column.key])}
        </TableCell>
      )
    })

    return (
      <TableRow key={id} hover={!!onRowClick} onClick={onRowClick && (() => onRowClick(row))}>
        {columns}
      </TableRow>
    )
  })

  return (
    <TableContainer component={Paper} variant="outlined">
      <Table size="small">
        <TableHead>
          <TableRow>
            {heading}
          </TableRow>
        </TableHead>
        <TableBody>
          {rows}
        </TableBody>
      </Table>
    </TableContainer>
  )
}
