import React from 'react'
import FastImage from 'react-native-fast-image'

const AppFastImage = ({
    source,
    style,
    resizeMode = FastImage.resizeMode.cover,
    ...restProps
}) => {
    return (
        <FastImage
            source={source}
            style={style}
            resizeMode={resizeMode}
            {...restProps}
        />
    )
}

export default AppFastImage
