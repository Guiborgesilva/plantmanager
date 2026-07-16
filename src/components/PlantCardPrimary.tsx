import React from 'react'
import {
    StyleSheet,
    Text,
    TouchableOpacity,
    type TouchableHighlightProps
} from 'react-native'
import { SvgFromUri } from 'react-native-svg'
import colors from '../styles/colors'
import fonts from '../styles/fonts'

interface PlantProps extends TouchableHighlightProps {
    data: {
        name: string
        photo: string
    }
}

export function PlantCardPrimary({ data, ...rest }: PlantProps) {
    return (
        <TouchableOpacity style={styles.container} {...rest}>
            <SvgFromUri uri={data.photo} width={70} height={70} />
            <Text style={styles.name}>{data.name}</Text>
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        maxWidth: '45%',
        backgroundColor: colors.shape,
        borderRadius: 20,
        paddingVertical: 10,
        alignItems: 'center',
        margin: 10
    },
    name: {
        color: colors.green_dark,
        fontFamily: fonts.heading,
        marginVertical: 16
    }
})
