import { StyleSheet } from "react-native"
import React, { forwardRef, memo, useState } from "react"
import RBSheet from "react-native-raw-bottom-sheet"
import { colors, hp, wp } from "@/theme"

const RbSheetCompnonet = forwardRef(({ children, height, bgColor, wrapperColor, containerStyle, onClose }, ref) => {
	const [isVisible, setIsVisible] = useState(false)
	return (
		<>
			{/* {isVisible && (
				<BlurView
					style={StyleSheet.absoluteFill}
					blurType="light"
					blurAmount={5}
				/>
			)} */}

			<RBSheet
				ref={ref}
				closeOnDragDown={true}
				closeOnPressMask={true}
				onOpen={() => setIsVisible(true)}
				onClose={onClose ? onClose : () => setIsVisible(false)}
				height={height}
				draggable
				customStyles={{
					wrapper: {
						backgroundColor: wrapperColor ?? colors.black_3,
					},
					container: {
						backgroundColor: bgColor ?? colors.white,
						borderTopLeftRadius: 20,
						borderTopRightRadius: 20,
						...containerStyle,
					},
					draggableIcon: {
						backgroundColor: '#B9C0C9',
						width: wp(24),
						height: hp(.35)
					},
				}}

			>
				{children}
			</RBSheet>
		</>
	)
})

export default memo(RbSheetCompnonet)
