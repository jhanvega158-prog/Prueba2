import React from 'react';
import { StatusBar, View, Image } from 'react-native';
import { TitleComponent } from '../components/TitleComponent';
import { PRIMARY_COLOR } from '../commons/constants';
import { BodyComponent } from '../components/BodyComponent';

export const Screen3 = () => {

    return (
        <View>
            <StatusBar backgroundColor={PRIMARY_COLOR} />
            <TitleComponent title='Imagen 2' />
            <BodyComponent>
                <Image
                    source={require('../../assets/imagen2.jpg')}
                    style={{ width: 250, height: 250, alignSelf: 'center' }}
                />
            </BodyComponent>
        </View>
    )
}