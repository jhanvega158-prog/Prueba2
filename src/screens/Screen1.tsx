import React from 'react';
import { StatusBar, View } from 'react-native';
import { TitleComponent } from '../components/TitleComponent';
import { PRIMARY_COLOR } from '../commons/constants';
import { BodyComponent } from '../components/BodyComponent';
import { ButtonComponent } from '../components/ButtonComponent';
import { StackScreenProps } from '@react-navigation/stack';

interface Props extends StackScreenProps<any, any> {}

export const Screen1 = ({ navigation }: Props) => {

    const handleImagen1 = (): void => {
        navigation.navigate('Screen2');
    }

    const handleImagen2 = (): void => {
        navigation.navigate('Screen3');
    }

    const handleMayorIgual = (): void => {
        navigation.navigate('Screen4');
    }

    const handleMenorIgual = (): void => {
        navigation.navigate('Screen5');
    }

    return (
        <View>
            <StatusBar backgroundColor={PRIMARY_COLOR} />
            <TitleComponent title='BIENVENIDO' />
            <BodyComponent>

                <ButtonComponent title='Imagen 1' onPress={handleImagen1} />
                <ButtonComponent title='Imagen 2' onPress={handleImagen2} />
                <ButtonComponent title='>=' onPress={handleMayorIgual} />
                <ButtonComponent title='<=' onPress={handleMenorIgual} />

            </BodyComponent>
        </View>
    )
}