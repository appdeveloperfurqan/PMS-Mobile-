// src/styles/globalStyles.js
import { fonts } from '@/assets/fonts';
import { colors, getFontSize, hp, shadows, wp } from '@/theme';
import { StyleSheet } from 'react-native';

const globalStyles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: wp(4),
    backgroundColor: colors.bgColor,
  },
  center: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  centerContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  rowCenter: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  rowJustify: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  rowStartJustify: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  columnJustify: {
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  columnCenter: {
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
  },
  flexRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  flexRowWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  flexRowGap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp(2),
  },
  flexRowStart: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  flexRowGap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: hp(1),
  },
  flexRowGap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: hp(1),
  },
  flexRowWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  flexColumn: {
    flexDirection: 'column',
    alignItems: 'flex-start',
  },
  flexJustifyStart: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  flexJustifyEnd: {
    alignItems: 'flex-end',
  },
  absoluteZero: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  authLogo: {
    height: wp(10),
    width: wp(55),
    resizeMode: 'contain',
    alignSelf: 'center',
    marginVertical: hp(4),
  },
  errorText: {
    color: colors.red,
    fontSize: getFontSize(12),
    marginBottom: hp(1),
    fontFamily: fonts.regular,
  },
  inputFieldIcon: {
    height: hp(2.3),
    width: hp(2.3),
  },
  error: {
    color: colors.red,
    fontSize: getFontSize(12),
    marginTop: hp(0.6),
    marginLeft: wp(0.5),
  },
  label: {
    marginLeft: wp(0.5),
    marginBottom: hp(1),
  },
  fieldsMarginBottom: {
    marginBottom: hp(1.5),
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: hp(1.4),
    paddingHorizontal: wp(3),
    backgroundColor: colors.white,
    borderColor: colors.primary,
    borderWidth: 1,
    justifyContent: 'space-between',
  },
  multilineWrapper: {
    flexDirection: 'row',
    borderRadius: hp(1.4),
    paddingHorizontal: wp(3),
    height: hp(14),
    alignItems: 'flex-start',
    paddingVertical: hp(1),
    borderWidth: 1,
    borderColor: colors.primary,
    backgroundColor: colors.white
  },
  input: {
    flex: 1,
    fontSize: getFontSize(14),
    fontFamily: fonts.regular,
    color: colors.black
  },
  userImage: {
    height: wp(11),
    width: wp(11),
    borderRadius: wp(11 / 2),
  },
  hitSlop: {
    top: hp(0.8),
    left: hp(0.8),
    right: hp(0.8),
    bottom: hp(0.8),
  },
  authContainer: {
    width: '100%',
    backgroundColor: colors.black,
    borderTopLeftRadius: hp(4),
    borderTopRightRadius: hp(4),
    paddingHorizontal: wp(5),
    paddingVertical: hp(2.5),
    gap: hp(2.8),
  },
});

export default globalStyles;
