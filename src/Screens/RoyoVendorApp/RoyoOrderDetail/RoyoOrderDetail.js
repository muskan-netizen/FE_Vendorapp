import moment from 'moment';
import React, { useEffect, useState } from 'react';
import Share from 'react-native-share';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Image,
  TouchableOpacity,
  Share as RNShare,
  FlatList,
  Linking,
  Alert,
} from 'react-native';
import { useSelector } from 'react-redux';
import ButtonWithLoader from '../../../Components/ButtonWithLoader';
import Header from '../../../Components/Header';
import WrapperContainer from '../../../Components/WrapperContainer';
import imagePath from '../../../constants/imagePath';
import actions from '../../../redux/actions';
import colors from '../../../styles/colors';
import fontFamily from '../../../styles/fontFamily';
import {
  moderateScale,
  moderateScaleVertical,
  textScale,
  width,
} from '../../../styles/responsiveSize';
import { customMarginBottom } from '../../../utils/constants/constants';
import { getImageUrl, showError } from '../../../utils/helperFunctions';
import { dialCall } from '../../../utils/openNativeApp';
import { loaderOne } from '../../../Components/Loaders/AnimatedLoaderFiles';
import { isEmpty } from 'lodash';
import FastImage from 'react-native-fast-image';
import strings from '../../../constants/lang';
import navigationStrings from '../../../navigation/navigationStrings';
import { getBundleId } from 'react-native-device-info';
import { appIds } from '../../../utils/constants/DynamicAppKeys';
import RejectResonModal from '../../../Components/RejectResonModal';

const RoyoOrderDetail = (props) => {
  const { navigation } = props;
  const { data, selectedVendor, index } = props.route.params;
  const { appData, appStyle, currencies, languages } = useSelector(
    (state) => state?.initBoot,
  );
  const [state, setState] = useState({
    address: '',
    isLoadingB: false,
    showUpcomingStatus: false,
    current_status: data?.order_status?.current_status,
    upcoming_status: data?.order_status?.upcoming_status,
    orderInfo: {},
    userDocumentList: [],
    isRejectResonModal: false,
    rejectedOrder: {},
  });
  const {
    showUpcomingStatus,
    current_status,
    upcoming_status,
    isLoadingB,
    address,
    orderInfo,
    userDocumentList,
    isRejectResonModal,
    rejectedOrder,
  } = state;
  const fun = async () => {
    try {
      // Get customer phone number from orderInfo (like in reference file)
      const vendorPhoneNumber = orderInfo?.user?.phone_number?.replace(/\s/g, '') || '';
      const dialCode = orderInfo?.user?.dial_code || '';
      
      if (!vendorPhoneNumber) {
        Alert.alert(
          'Error',
          'Customer phone number not available.',
          [{ text: 'OK' }]
        );
        return;
      }
      
      // Construct WhatsApp URL (simple format like reference)
      const url = `whatsapp://send?phone=${dialCode}${vendorPhoneNumber}`;
      
      // Try to open WhatsApp directly
      Linking.openURL(url)
        .then((data) => {
          console.log('WhatsApp Opened successfully', data);
        })
        .catch((error) => {
          console.log('WhatsApp open error:', error);
          // Fallback: try with react-native-share
          Share.shareSingle({
            title: 'Share via',
            message: '',
            social: 'WHATSAPP',
            whatsAppNumber: `${dialCode}${vendorPhoneNumber}`,
          })
            .then((res) => {
              console.log('Share.shareSingle success:', res);
            })
            .catch((shareError) => {
              console.log('Share.shareSingle failed:', shareError);
              Alert.alert(
                'Error',
                'Make sure WhatsApp is installed on your device.',
                [{ text: 'OK' }]
              );
            });
        });
    } catch (error) {
      console.log('Error in WhatsApp sharing:', error);
      Alert.alert(
        'Error',
        'Make sure WhatsApp is installed on your device.',
        [{ text: 'OK' }]
      );
    }
  };

  useEffect(() => {
    _getOrderDetailScreen();
  }, []);
  const _getOrderDetailScreen = () => {
    let collectedData = {};
    collectedData['order_id'] = data?.id;
    if (selectedVendor) {
      collectedData['vendor_id'] = selectedVendor?.id;
    }
    console.log(data, '=====res');
    updateState({ isLoadingB: true });
    actions
      .getOrderDetail(collectedData, {
        code: appData?.profile?.code,
        currency: currencies?.primary_currency?.id,
        language: languages?.primary_language?.id,
      })
      .then((res) => {
        console.log(res.data, '=====res >>>>>');
        console.log('schedule_slot in res.data:', res?.data?.schedule_slot);
        console.log('schedule_slot in data prop:', data?.schedule_slot);
        updateState({ isLoadingB: false });
        if (res?.data) {
          updateState({
            address: res.data.address,
            isLoadingB: false,
            orderInfo: res.data,
            userDocumentList: res?.data?.user_document_list,
          });
        }
      })
      .catch(errorMethod);
  };
  const errorMethod = (error) => {
    updateState({
      isLoading: false,
      isLoadingB: false,
      isLoading: false,
      isLoadingC: false,
    });
    showError(error?.message || error?.error);
  };
  const updateOrderStatus = (acceptRejectData, status) => {
    let data = {};
    data['order_id'] = acceptRejectData?.id;
    data['vendor_id'] = selectedVendor?.id;
    data['order_status_option_id'] = status;
    updateState({ isLoadingB: true });
    actions
      .updateOrderStatus(data, {
        code: appData?.profile?.code,
        currency: currencies?.primary_currency?.id,
        language: languages?.primary_language?.id,
      })
      .then((res) => {
        console.log(res, 'res>>>acceptRejectOrder and the hello');
        updateState({
          isLoadingB: false,
        });
        if (res && res.status == 'success') {
          updateState({
            showUpcomingStatus: false,
            current_status: res?.order_status?.current_status,
            upcoming_status: res?.order_status?.upcoming_status,
          });
        }
      })
      .catch((err) => {
        console.log(err);
        updateState({
          isLoadingB: false,
        });
      });
  };


  const onClose = () => {
    updateState({
      isRejectResonModal: false
    })
  }
  const onSubmit = () => {
    updateOrderStatus(data, 8)
    updateState({
      isRejectResonModal: false
    })
  }
  const _onChangeText = (key) => (val) => {
    updateState({ [key]: val });
  };
  const onRejectPress = (item, status) => {
    updateState({
      isRejectResonModal: true,
      // rejectedOrder:item,

    })
  }
  const updateState = (data) => setState((state) => ({ ...state, ...data }));
  const toggleUpcomingStatus = () => {
    updateState({
      showUpcomingStatus: !showUpcomingStatus,
    });
  };

  console.log(appData, 'data>>>>data');

  const renderUserDetails = (item, index) => {
    return (
      <View style={{ marginTop: moderateScaleVertical(15) }}>
        <Text style={{ fontFamily: fontFamily.bold, fontSize: textScale(13) }}>
          {'• '}
          {item?.primary?.name}
        </Text>
        <View style={{ marginHorizontal: moderateScale(5), marginTop: 5 }}>
          {item?.file_type == 'Text' ? (
            <Text>{item?.user_document?.file_name}</Text>
          ) : item?.file_type == 'Image' ? (
            <FastImage
              source={{
                uri: getImageUrl(
                  item?.user_document?.image_file?.image_fit,
                  item?.user_document?.image_file?.image_path,
                  '500/500',
                ),
              }}
              style={{ height: 70, width: 70 }}
            />
          ) : (
            <TouchableOpacity
              onPress={() =>
                Linking.openURL(item?.user_document?.image_file?.storage_url)
              }>
              <Text
                style={{
                  color: colors.blueColor,
                  textDecorationLine: 'underline',
                }}>
                {strings.VIEW_PDF}
              </Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    );
  };

  const backPress = () => {

    navigation.navigate(navigationStrings?.VENDOR_ORDER, { index: index });
  }

  return (
    <WrapperContainer
      isLoading={isLoadingB}
      bgColor="white"
      statusBarColor="white"
      barStyle="dark-content"
      source={loaderOne}>
      <Header
        headerStyle={{ marginVertical: moderateScaleVertical(16) }}
        leftIcon={imagePath.backRoyo}
        centerTitle={`Order #${data.order_number}`}
        onPressLeft={backPress}
      />
      {/* <View style={{...styles.orderNumberBox, zIndex: -1}}>
        <Text style={styles.orderNumber}>Order #{data.order_number}</Text>
      </View> */}
      <ScrollView
        style={styles.container}
        bounces={false}
        showsVerticalScrollIndicator={false}>
        {current_status?.id != 1 ? (
          <View>
            <Text style={styles.jobStatus}>{strings.JOB_STATUS}</Text>
            <View style={styles.preparingBox}>
              <Text style={{ ...styles.font16Semibold, color: colors.white }}>
                {current_status?.title}
              </Text>
              <TouchableOpacity
                disabled={!data?.order_status?.upcoming_status}
                onPress={toggleUpcomingStatus}>
                <Image source={imagePath.dropdownTriangle} />
              </TouchableOpacity>
            </View>
            {showUpcomingStatus && upcoming_status ? (
              <TouchableOpacity
                activeOpacity={1}
                style={styles.upcomingStatus}
                onPress={() => updateOrderStatus(data, upcoming_status?.id)}>
                <Text style={{ ...styles.font16Semibold, color: colors.white }}>
                  {upcoming_status?.title}
                </Text>

                <Image
                  style={{ tintColor: colors.white }}
                  source={imagePath.selectedRoyo}
                />
              </TouchableOpacity>
            ) : null}
          </View>
        ) : null}
        <View style={{ ...styles.orderNumberBox, zIndex: -1 }}>
          {/* <Text style={styles.orderNumber}>Order #{data.order_number}</Text> */}
          <Text style={styles.orderNumber}>{strings.ORDERAT}:</Text>
          {/* <Text style={styles.orderTime}>{`${moment(data?.date_time).format(
            'DD MMM,YYYY',
          )} ${moment(data?.date_time).format('LT')} `}</Text> */}
          <Text style={styles.orderNumber}>
            {data?.date_time} 
            {/* {moment.utc(data?.date_time).local().format('DD-MMM-YYYY hh:mm:a')} */}
          </Text>
        </View>
        {(!!data?.schedule_slot || !!orderInfo?.schedule_slot) && (
          <View style={{ ...styles.orderNumberBox, zIndex: -1, marginTop: moderateScaleVertical(8) }}>
            <Text style={[styles.orderNumber, { fontFamily: fontFamily.semiBold }]}>
              {strings.SCHEDULE_FOR || strings.SCHEDULED_FOR || 'Schedule For'}:
            </Text>
            <Text style={[styles.orderNumber, { flex: 1, textAlign: 'right', fontFamily: fontFamily.medium, color: colors.themeColor2 }]}>
              {(() => {
                const slot = data?.schedule_slot || orderInfo?.schedule_slot;
                
                // If slot is an object with date and time properties
                if (slot && typeof slot === 'object') {
                  if (slot.date && slot.time) {
                    // Format date if it's a valid date string
                    let formattedDate = slot.date;
                    if (moment(slot.date, 'DD-MM-YYYY', true).isValid()) {
                      formattedDate = moment(slot.date, 'DD-MM-YYYY').format('DD MMM YYYY');
                    } else if (moment(slot.date).isValid()) {
                      formattedDate = moment(slot.date).format('DD MMM YYYY');
                    }
                    return `${formattedDate} (${slot.time})`;
                  } else if (slot.slot_date && slot.slot_time) {
                    let formattedDate = slot.slot_date;
                    if (moment(slot.slot_date, 'DD-MM-YYYY', true).isValid()) {
                      formattedDate = moment(slot.slot_date, 'DD-MM-YYYY').format('DD MMM YYYY');
                    } else if (moment(slot.slot_date).isValid()) {
                      formattedDate = moment(slot.slot_date).format('DD MMM YYYY');
                    }
                    return `${formattedDate} (${slot.slot_time})`;
                  } else if (slot.start_time && slot.end_time) {
                    return `(${slot.start_time} - ${slot.end_time})`;
                  }
                  // If it's an object, try to stringify it
                  return JSON.stringify(slot);
                }
                
                // If it's a string, try to parse and format it
                if (typeof slot === 'string') {
                  // Check if it contains date and time range (e.g., "23-12-2025 08:00 PM - 08:30 PM")
                  const timeRangeMatch = slot.match(/(\d{2}-\d{2}-\d{4})\s+(\d{2}:\d{2}\s+[AP]M)\s*-\s*(\d{2}:\d{2}\s+[AP]M)/i);
                  if (timeRangeMatch) {
                    const [, dateStr, startTime, endTime] = timeRangeMatch;
                    const formattedDate = moment(dateStr, 'DD-MM-YYYY').format('DD MMM YYYY');
                    return `${formattedDate} (${startTime} - ${endTime})`;
                  }
                  
                  // Check if it's just a date-time string
                  if (moment(slot, 'DD-MM-YYYY HH:mm A', true).isValid()) {
                    const formatted = moment(slot, 'DD-MM-YYYY HH:mm A');
                    return `${formatted.format('DD MMM YYYY')} (${formatted.format('hh:mm A')})`;
                  } else if (moment(slot, 'DD-MM-YYYY', true).isValid()) {
                    return moment(slot, 'DD-MM-YYYY').format('DD MMM YYYY');
                  } else if (moment(slot).isValid()) {
                    const formatted = moment(slot);
                    return `${formatted.format('DD MMM YYYY')} (${formatted.format('hh:mm A')})`;
                  }
                  
                  // Return as is if can't parse
                  return slot;
                }
                
                return slot || '';
              })()}
            </Text>
          </View>
        )}
        <FlatList
          bounces={false}
          showsVerticalScrollIndicator={false}
          data={
            orderInfo.vendors && orderInfo.vendors[0]
              ? orderInfo.vendors[0].products
              : []
          }
          keyExtractor={(val, index) => index}
          renderItem={({ item, index }) => {
            console.log(item, "dgdfdffgdf");
            return (
              <View style={styles.itemBox}>
                <Image
                  style={styles.itemImage}
                  source={{
                    uri: getImageUrl(
                      item?.image_path?.image_fit,
                      item?.image_path?.image_path,
                      '500/500',
                    ),
                  }}
                />
                <View style={{flex:1}}>
                <View style={{flexDirection:'row', flex: 1,justifyContent: 'space-around',alignItems:'center' }}>
                <View style={{}}>
                  <Text style={styles.font16Medium}>
                    {item?.translation?.title}
                  </Text>
                  <Text style={styles.font13Regular}>
                    {item.quantity}
                    {strings.UNIT}
                  </Text>
                  <Text style={styles.font14Regular}>
                    {currencies?.primary_currency?.symbol}{' '}
                    {Number(item.price).toFixed(2)}
                  </Text>

                
                </View>
                <Text style={styles.font16Semibold}>
                  {`${currencies?.primary_currency?.symbol} ${Number(
                    item.quantity * item.price,
                  ).toFixed(2)}`}
                </Text>
                </View>
                {!isEmpty(item?.addon) && <View style={{marginLeft: moderateScale(24),marginTop:moderateScale(8)}}>
                {item?.addon?.map((items) => {
                    return (
                        <Text style={styles.font13Regular}>
                          {`${items?.set?.title} (${items?.option?.title}) = ${Number(items?.option?.price).toFixed(2)} `}
                        </Text>
                    )
                  })}
                </View>}

                {!isEmpty(item?.variant_options) && <View style={{marginLeft: moderateScale(24),}}>
                {item?.variant_options?.map((items) => {
                    return (
                        <Text style={styles.font13Regular}>
                          {`${items?.title} = (${items?.option})`}
                        </Text>
                    )
                  })}


                </View>}
                </View>
                
              </View>
            );
          }}
          contentContainerStyle={styles.orderBox}
          ItemSeparatorComponent={() => <View style={styles.itemSeperator} />}
        />



        <View style={{ margin: moderateScaleVertical(16) }}>



          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={styles.font15Medium}>{strings.SUBTOTAL}</Text>
            <Text style={styles.font15Semibold}>
              {currencies?.primary_currency?.symbol}{' '}
              {Number(data.payable_amount).toFixed(2)}
            </Text>
          </View>

          {/* <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
            <Text style={styles.font15Medium}>{strings.DELIVERYFEE}</Text>
            <Text style={styles.font15Semibold}>
              {currencies?.primary_currency?.symbol}{' '}
              {Number(data.total_delivery_fee).toFixed(2)}
            </Text>
          </View> */}
          {!!orderInfo?.specific_instructions && <View style={{ marginVertical: moderateScale(8), flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={{ ...styles.font15Medium, width: moderateScale(width / 3) }}>
              {strings.SPECIAL_INSTRUCTION}
            </Text>
            <Text style={{ ...styles.font14Regular, width: moderateScale(width / 2), textAlign: 'right' }}>
              {orderInfo?.specific_instructions}
            </Text>
          </View>
          }
          <View style={styles.dashLine} />
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={styles.font15Medium}>{strings.TOTAL}</Text>
            <Text style={{ ...styles.font15Semibold, color: colors.themeColor2 }}>
              {`${currencies?.primary_currency?.symbol} ${Number(
                parseFloat(data.payable_amount)
              ).toFixed(2)}`}
            </Text>
          </View>
        </View>
        <View
          style={{
            padding: moderateScaleVertical(16),
            backgroundColor: colors.whiteSmokeColor,
          }}>
          {getBundleId() != appIds.doortaq && <View style={styles.flexRow}>
            <Text style={styles.font14Semibold}>
              {strings.DELIEVERY_ADDRESS}
            </Text>
            <View style={{ flexDirection: 'row' }}>
              <TouchableOpacity onPress={() => dialCall(appData?.profile?.phone_number)}>
                <Image source={imagePath.callRoyo} />
              </TouchableOpacity>
              <TouchableOpacity onPress={fun}>
                <Image
                  style={{
                    marginLeft: moderateScaleVertical(10),
                    // ...styles.shareImage,
                  }}
                  source={imagePath.whatsAppRoyo}
                />
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() =>
                  RNShare.share({
                    // message: 'https://www.google.com',
                    title: 'this is my title',
                    url: 'https://www.google.com',
                  })
                }>
                <Image
                  style={{
                    marginLeft: moderateScaleVertical(10),
                  }}
                  source={imagePath.shareRoyo}
                />
              </TouchableOpacity>
            </View>
          </View>}

          <View style={styles.locationBox}>
            <Image style={styles.locationImage} source={imagePath.icMap} />
            <View style={{ justifyContent: 'space-evenly' }}>
              <Text style={{ fontFamily: fontFamily.semiBold, fontSize: 16 }}>
                {data.user_name}
              </Text>
              <Text
                style={{
                  ...styles.font13Regular,
                  marginTop: moderateScaleVertical(5),
                }}>
                {address?.street}
              </Text>
              <Text style={styles.font13Regular}>
                {address?.city + ', ' + address?.country}
              </Text>
            </View>
          </View>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={{ ...styles.font14Semibold }}>
              {strings.PAYMENT_METHOD}
            </Text>
            <Text style={{ ...styles.font14Semibold, color: colors.black }}>
              {data.payment_option_title}
            </Text>
          </View>
        </View>
        <View style={{ marginHorizontal: moderateScale(20) }}>
          {!isEmpty(userDocumentList) &&
            userDocumentList.map(renderUserDetails)}
        </View>
        {current_status?.id == 1 ? (
          <View style={styles.buttonBox}>
            <ButtonWithLoader
              btnText={strings.REJECT}
              btnTextStyle={styles.btnText}
              btnStyle={styles.btnContainer}
              onPress={onRejectPress}
            />
            <ButtonWithLoader
              btnText={strings.CONFIRM}
              btnTextStyle={{ ...styles.btnText, color: colors.white }}
              btnStyle={{
                ...styles.btnContainer,
                backgroundColor: colors.themeColor2,
                marginLeft: moderateScale(10),
              }}
              onPress={() => updateOrderStatus(data, 7)}
            />
          </View>
        ) : null}
      </ScrollView>
      {
        !!isRejectResonModal && (
          <RejectResonModal
            isVisible={isRejectResonModal}
            onClose={onClose}
            onSubmit={onSubmit}
            onChangeText={_onChangeText('reason')}
          />
        )
      }
    </WrapperContainer>
  );
};

export default RoyoOrderDetail;

const styles = StyleSheet.create({
  font15Medium: {
    fontSize: textScale(15),
    fontFamily: fontFamily.medium,
    color: colors.blackOpacity43,
  },
  font15Semibold: {
    fontFamily: fontFamily.semiBold,
    fontSize: textScale(15),
    color: colors.black,
  },
  font16Medium: {
    fontSize: 16,
    fontFamily: fontFamily.medium,
  },
  font16Semibold: {
    fontFamily: fontFamily.semiBold,
    fontSize: 16,
    alignSelf: 'flex-end',
  },
  font13Regular: {
    fontFamily: fontFamily.regular,
    color: colors.blackOpacity40,
    fontSize: 13,
  },
  font14Regular: {
    fontSize: 14,
    fontFamily: fontFamily.regular,
  },
  font14Semibold: {
    color: colors.blackOpacity43,
    fontSize: 14,
    fontFamily: fontFamily.semiBold,
  },
  header: {
    marginBottom: moderateScaleVertical(32),
    marginHorizontal: moderateScaleVertical(16),
  },
  container: {
    flex: 1,
    // marginTop: moderateScaleVertical(24),
    paddingBottom: moderateScaleVertical(10),
    // marginBottom: moderateScaleVertical(16),
    marginBottom: customMarginBottom(),
  },
  jobStatus: {
    fontSize: 18,
    fontFamily: fontFamily.medium,
    marginHorizontal: moderateScaleVertical(16),
    // marginTop: moderateScaleVertical(16),
  },
  preparingBox: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: moderateScale(20),
    paddingVertical: moderateScaleVertical(15),
    borderRadius: moderateScale(5),
    backgroundColor: colors.themeColor2,
    marginTop: moderateScaleVertical(16),
    marginHorizontal: moderateScaleVertical(16),
    alignItems: 'center',
  },
  upcomingStatus: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: moderateScale(20),
    paddingVertical: moderateScaleVertical(15),
    borderRadius: moderateScale(5),
    backgroundColor: colors.themeColor2,
    marginTop: moderateScaleVertical(16),
    marginHorizontal: moderateScaleVertical(16),
    alignItems: 'center',
    marginTop: 0,
    zIndex: 23,
    position: 'absolute',
    bottom: -moderateScaleVertical(48),
    width: width - moderateScaleVertical(32),
  },
  orderNumberBox: {
    marginTop: moderateScaleVertical(16),
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: moderateScale(4),
    marginHorizontal: moderateScaleVertical(16),
  },
  orderNumber: {
    color: colors.blackOpacity66,
    fontFamily: fontFamily.regular,
    fontSize: 16,
  },
  orderTime: {
    color: colors.blackOpacity66,
    fontFamily: fontFamily.regular,
    fontSize: 16,
  },
  itemBox: {
    flexDirection: 'row',
    padding: moderateScale(16),
  },
  itemImage: {
    width: moderateScale(65),
    height: moderateScale(65),
    borderRadius: moderateScale(5),
    marginRight: moderateScale(16),
  },
  orderBox: {
    borderRadius: moderateScale(8),
    backgroundColor: colors.whiteSmokeColor,
    margin: moderateScaleVertical(16),
  },
  itemSeperator: {
    borderBottomColor: colors.lightGreyBgColor,
    borderBottomWidth: 1,
    marginHorizontal: moderateScale(16),
  },
  dashLine: {
    borderWidth: 1,
    borderStyle: 'dashed',
    borderRadius: 1,
    flex: 1,
    marginVertical: moderateScaleVertical(16),
    borderColor: colors.lightGreyBgColor,
  },
  shareImage: {
    height: moderateScaleVertical(23),
    width: moderateScaleVertical(23),
  },
  locationBox: {
    flexDirection: 'row',
    marginVertical: moderateScale(16),
    borderRadius: moderateScale(6),
  },
  locationImage: {
    width: moderateScale(65),
    height: moderateScale(65),
    borderRadius: moderateScale(5),
    marginRight: moderateScaleVertical(16),
  },
  btnText: {
    color: colors.themeColor2,
    // paddingHorizontal: moderateScale(16),
    textTransform: 'none',
    fontSize: textScale(14),
  },
  buttonBox: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    margin: moderateScaleVertical(16),
  },
  btnContainer: {
    borderRadius: moderateScale(5),
    backgroundColor: colors.white,
    borderColor: colors.themeColor2,
    paddingHorizontal: moderateScale(20),
  },
  flexRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});
