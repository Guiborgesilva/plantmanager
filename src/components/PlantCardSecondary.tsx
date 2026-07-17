import React from 'react'
import {
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
    type TouchableHighlightProps
} from 'react-native'

import { SvgFromUri } from 'react-native-svg'
import colors from '../styles/colors'
import fonts from '../styles/fonts'
import { Feather } from '@expo/vector-icons'

interface PlantProps extends TouchableHighlightProps {
    data: {
        name: string
        photo: string
        hour: string
    }
    handleRemove: () => void
}

function handleRemove() {}

export function PlantCardSecondary({
    data,
    handleRemove,
    ...rest
}: PlantProps) {
    return (
        <TouchableOpacity style={styles.container} {...rest}>
            <SvgFromUri uri={data.photo} width={50} height={50} />
            <Text style={styles.title}>{data.name}</Text>
            <View style={styles.details}>
                <Text style={styles.timeLabel}>Regar às</Text>
                <Text style={styles.time}>{data.hour}</Text>
            </View>
            <View style={styles.removeButton}>
                <TouchableOpacity onPress={handleRemove}>
                    <Feather name="trash" size={28} color={colors.red} />
                </TouchableOpacity>
            </View>
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    container: {
        width: '100%',
        paddingHorizontal: 10,
        paddingVertical: 25,
        borderRadius: 20,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.shape,
        marginVertical: 5
    },
    title: {
        flex: 1,
        marginLeft: 10,
        fontFamily: fonts.heading,
        fontSize: 17,
        color: colors.heading
    },
    details: {
        alignItems: 'flex-end'
    },
    timeLabel: {
        fontSize: 16,
        fontFamily: fonts.text,
        color: colors.body_light
    },
    time: {
        marginTop: 5,
        fontSize: 16,
        fontFamily: fonts.heading,
        color: colors.body_dark
    },
    removeButton: {
        marginLeft: 50
    }
})
