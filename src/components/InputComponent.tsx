import React from 'react'
import { TextInput } from 'react-native'
import { stylesGlobal } from '../theme/appTheme'

interface Props {
  numero: string
  onChangeText: (value: string) => void
}

export const InputComponent = ({ numero, onChangeText }: Props) => {
  return (
    <TextInput
      value={numero}
      onChangeText={onChangeText}
      keyboardType="numeric"
      style={stylesGlobal.input}
    />
  )
}