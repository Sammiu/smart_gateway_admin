import React from 'react'

export function useForceUpdate(): () => void {
  const [value, setValue] = React.useState(0)

  return () => setValue(value + 1)
}