import React, { useState } from 'react'
import { View, Text } from 'react-native'
import { InputComponent } from '../components/InputComponent'
import { ButtonComponent } from '../components/ButtonComponent'
import { stylesGlobal } from '../theme/appTheme'

export const Screen4 = () => {

  const [num1, setNum1] = useState('')
  const [num2, setNum2] = useState('')
  const [resultado, setResultado] = useState('')

  const comparar = () => {
    const n1 = Number(num1)
    const n2 = Number(num2)

    if (n1 >= n2) {
      setResultado('Es mayor o igual')
    } else {
      setResultado('No es mayor o igual')
    }
  }

  return (
    <View style={{ flex: 1 }}>
      <View style={stylesGlobal.containerBody}>
        <InputComponent numero={num1} onChangeText={setNum1} />
        <InputComponent numero={num2} onChangeText={setNum2} />
        <ButtonComponent title=">=" onPress={comparar} />
        <Text>{resultado}</Text>
      </View>
    </View>
  )
}