import React from 'react';
import { StatusBar, View, Image } from 'react-native';
import { TitleComponent } from '../components/TitleComponent';
import { PRIMARY_COLOR } from '../commons/constants';
import { BodyComponent } from '../components/BodyComponent';

export const Screen2 = () => {

    return (
        <View>
            <StatusBar backgroundColor={PRIMARY_COLOR} />
            <TitleComponent title='Imagen 1' />
            <BodyComponent>
                <Image
                    source={require('../../assets/imagen1.jpg')}
                    style={{ width: 250, height: 250, alignSelf: 'center' }}
                />
            </BodyComponent>
        </View>
    )
}