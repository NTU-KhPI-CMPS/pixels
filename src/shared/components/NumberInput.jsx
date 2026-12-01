import { useState } from 'react'

import { TextField } from '@mui/material'

export default function NumberInput(
  {
    title,
    min = 0,
    max = 1_000_000,
    step = 1,
    initialValue = min,
    description,
    oddOnly,
    ...other
  }) {

  const [value, setValue] = useState(initialValue)

  function blurred() {
    setValue((value) => {
      const rounded = oddOnly ? roundFloatToNearestOddInt(value) : Math.round(value)
      return Math.min(max, Math.max(min, rounded))
    })
  }

  function roundFloatToNearestOddInt(f) {
    const round = Math.round(f)

    if (round % 2 === 0) {
      const upDiff = Math.abs(f - (round + 1))
      const downDiff = Math.abs(f - (round - 1))

      return upDiff < downDiff ? round + 1 : round - 1
    }

    return round
  }

  return (
    <TextField
      fullWidth
      type="number"
      label={title}
      value={value}
      helperText={description ? `${description} (${min} - ${max})` : `${min} - ${max}`}
      slotProps={{ htmlInput: { min, max, step } }}
      onChange={event => setValue(event.target.value)}
      onBlur={blurred}
      {...other}
    />
  )
}
