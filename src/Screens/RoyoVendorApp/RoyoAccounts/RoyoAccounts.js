import React, { useEffect, useState } from 'react';
import { Alert, I18nManager } from 'react-native';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Share,
  SafeAreaView,
} from 'react-native';
import { useSelector } from 'react-redux';
import ButtonComponent from '../../../Components/ButtonComponent';
import Header from '../../../Components/Header';
import { loaderOne } from '../../../Components/Loaders/AnimatedLoaderFiles';
import WrapperContainer from '../../../Components/WrapperContainer';
import imagePath from '../../../constants/imagePath';
import strings, { changeLaguage } from '../../../constants/lang';
import { resetStackAndNavigate } from '../../../navigation/NavigationService';
import navigationStrings from '../../../navigation/navigationStrings';
import actions from '../../../redux/actions';
import colors from '../../../styles/colors';
import fontFamily from '../../../styles/fontFamily';
import {
  moderateScale,
  moderateScaleVertical,
  textScale,
  width,
} from '../../../styles/responsiveSize';
import { showError } from '../../../utils/helperFunctions';
import QRCodeScanner from 'react-native-qrcode-scanner';
import { RNCamera } from 'react-native-camera';
import FastImage from 'react-native-fast-image';
import { appIds } from '../../../utils/constants/DynamicAppKeys';
import { getBundleId } from 'react-native-device-info';
import LanguageModal from '../../../Components/LanguageModal';
import RNRestart from 'react-native-restart';
import { setItem } from '../../../utils/utils';

const RoyoAccounts = (props) => {
  const { navigation } = props;

  const [state, setState] = useState({
    selectedVendor: null,
    vendor_list: [],
    isLoading: false,
    isRefreshing: false,
    vendorDetail: {},
    isSelectLanguageModal: false,
    allLangs: [],
  });

  const { selectedVendor, vendor_list, isLoading, isRefreshing, vendorDetail, isSelectLanguageModal, allLangs } =
    state;
  const { appData, currencies, languages } = useSelector(
    (state) => state?.initBoot,
  );
  let businessType = appData?.profile?.preferences?.business_type || null;

  const userData = useSelector((state) => state.auth.userData);
  const updateState = (data) => setState((state) => ({ ...state, ...data }));

  const { storeSelectedVendor } = useSelector((state) => state?.order);
  useEffect(() => {
    updateState({
      selectedVendor: storeSelectedVendor,
    });
  }, [storeSelectedVendor]);

  useEffect(() => {
    _getListOfVendor();
    // _getVendorProfile(selectedVendor);
  }, []);

  // Initialize languages for language modal
  useEffect(() => {
    if (languages?.all_languages) {
      const all_languages = [...languages.all_languages];
      all_languages.forEach((itm, indx) => {
        if (languages?.primary_language?.id === itm?.id) {
          all_languages[indx].isActive = true;
        } else {
          all_languages[indx].isActive = false;
        }
      });
      updateState({
        allLangs: [...all_languages],
      });
    }
  }, [languages]);

  useEffect(() => {
    console.log('check selectedVendor', selectedVendor);
    updateState({ isLoading: true });
    _getVendorProfile(selectedVendor);
  }, [selectedVendor]);

  const _getVendorProfile = () => {
    let vendordId = !!storeSelectedVendor?.id
      ? storeSelectedVendor?.id
      : selectedVendor?.id
        ? selectedVendor?.id
        : '';
    console.log('res__getRevnueData>>>profile>>account', vendordId);
    let data = {};
    data['vendor_id'] = vendordId;
    if (!data.vendor_id) {
      return false;
    }
    console.log('res__getRevnueData>>>profile>>account', vendordId);
    actions
      .getVendorProfile(data, {
        code: appData?.profile?.code,
        currency: currencies?.primary_currency?.id,
        language: languages?.primary_language?.id,
      })
      .then((res) => {
        console.log(res, 'res__getRevnueData>>>profile>>account');

        updateState({
          isRefreshing: false,
          isLoading: false,
          vendorDetail: res?.data,
        });
      })
      .catch(errorMethod);
  };

  const _reDirectToVendorList = () => {
    navigation.navigate(navigationStrings.VENDORLIST, {
      selectedVendor: selectedVendor,
      allVendors: vendor_list,
      screenType: navigationStrings.ROYO_VENDOR_ACCOUNT,
    });
  };

  const userlogout = () => {
    if (!!userData?.auth_token) {
      Alert.alert('', strings.LOGOUT_SURE_MSG, [
        {
          text: strings.CANCEL,
          onPress: () => console.log('Cancel Pressed'),
          style: 'destructive',
        },
        {
          text: strings.CONFIRM,
          onPress: async () => {
            await actions.userLogout();
            actions.cartItemQty('');
            // navigation.navigate(navigationStrings.LOGIN);
            resetStackAndNavigate(navigation, navigationStrings.LOGIN);
          },
        },
      ]);
    } else {
      // navigation.navigate(navigationStrings.LOGIN);
      resetStackAndNavigate(navigation, navigationStrings.LOGIN);
    }
  };
  const _getListOfVendor = () => {
    let vendordId = !!storeSelectedVendor?.id
      ? storeSelectedVendor?.id
      : selectedVendor?.id
        ? selectedVendor?.id
        : '';
    actions
      ._getListOfVendorOrders(
        `?limit=${1}&page=${1}&selected_vendor_id=${vendordId}`,
        {},
        {
          code: appData?.profile?.code,
          currency: currencies?.primary_currency?.id,
          language: languages?.primary_language?.id,
        },
      )
      .then((res) => {
        console.log('vendor orders res', res);
        updateState({
          vendor_list: res.data.vendor_list,
          selectedVendor: !!storeSelectedVendor?.id
            ? storeSelectedVendor
            : res.data.vendor_list.find((x) => x.is_selected),
          isLoading: false,
          isRefreshing: false,
        });
      })
      .catch(errorMethod);
  };
  const errorMethod = (error) => {
    updateState({ isLoading: false, isRefreshing: false });
    showError(error?.message || error?.error);
  };
  // Language modal functions
  const _selectLang = () => {
    updateState({isSelectLanguageModal: true});
  };

  const _onBackdropPress = () => {
    updateState({isSelectLanguageModal: false});
  };

  const _onLangSelect = (item, indx) => {
    const langs = [...allLangs];
    langs.forEach((item, index) => {
      if (index === indx) {
        langs[index].isActive = true;
      } else {
        langs[index].isActive = false;
      }
    });
    updateState({
      allLangs: [...langs],
    });
  };

  //Update language
  const updateLanguage = (item) => {
    const data = languages.all_languages.filter((x) => x.id == item.id)[0];

    if (data.sort_code !== languages.primary_language.sort_code) {
      let languagesData = {
        ...languages,
        primary_language: data,
      };

      setItem('setPrimaryLanguage', languagesData);
      setTimeout(() => {
        actions.updateLanguage(data);
        onSubmitLang(data.sort_code, languagesData);
      }, 1000);
    } else {
      updateState({isSelectLanguageModal: false});
    }
  };

  //update language all over the app
  const onSubmitLang = async (lang, languagesData) => {
    if (lang == '') {
      showError(strings.SELECT || 'Please select a language');
      return;
    } else {
      if (lang === 'ar') {
        I18nManager.forceRTL(true);
        setItem('language', lang);
        changeLaguage(lang);
        RNRestart.Restart();
      } else {
        I18nManager.forceRTL(false);
        setItem('language', lang);
        changeLaguage(lang);
        RNRestart.Restart();
      }
    }
  };

  const _updateLang = (selectedLangTitle) => {
    if (selectedLangTitle) {
      updateLanguage(selectedLangTitle);
    } else {
      updateState({isSelectLanguageModal: false});
    }
  };

  const data = [
    {
      text: 'Transactions',
      image: imagePath.transactionsRoyo,
      onPress: () =>
        navigation.navigate(navigationStrings.ROYO_VENDOR_TRANSACTIONS),
    },
    businessType == 'laundry' && {
      text: 'Scan QR',
      image: imagePath.paymentSettinRoyo,
      onPress: () => {
        actions.saveScannedQrValue('');
        navigation.navigate(navigationStrings.QR_ORDERS);
      },
    },
    {
      text: strings.CHANGE_LANG || 'Change Language',
      image: imagePath.settings,
      onPress: _selectLang,
    },
    {
      text: 'Signout',
      image: imagePath.signoutRoyo,
      onPress: userlogout,
    },
  ].filter(Boolean);


  const updateVendorProfile = () => {
    console.log(vendorDetail?.show_slot, 'vendorDetail?.show_slot');
    updateState({
      isLoading: true,
    });
    let data = {
      vendor_id: vendorDetail?.id,
      is_available: !!vendorDetail?.is_available ? 0 : 1
    }
    console.log(data,'sdgnsdfjg>>>>');
    actions
      .updateVendorProfile(
        data,
        {
          code: appData?.profile?.code,
          currency: currencies?.primary_currency?.id,
          language: languages?.primary_language?.id,
        },
      )
      .then(res => {
        console.log('updateVendorProfile>>>> ', res, );
        updateState({
          isRefreshing: false,
          isLoading: false,
          vendorDetail: res?.data,
        });
      })
      .catch(error => {
        console.log('updateVendorProfile', error, 'res');
      });
  };

  return (
    <WrapperContainer
      bgColor="white"
      // isLoadingB={isLoading}
      source={loaderOne}
      statusBarColor="white"
      barStyle="dark-content">
      <Header
        headerStyle={{ marginVertical: moderateScaleVertical(16) }}
        // centerTitle="Accounts | Foodies hub  "
        centerTitle={`Accounts | ${selectedVendor?.name} `}
        noLeftIcon
        imageAlongwithTitle={imagePath.dropdownTriangle}
        showImageAlongwithTitle
        onPressCenterTitle={() => _reDirectToVendorList()}
        onPressImageAlongwithTitle={() => _reDirectToVendorList()}
      />
      <View style={styles.container}>
        <View style={styles.header}>
          {vendorDetail?.logo?.proxy_url ? (
            <Image
              source={{
                uri: `${vendorDetail?.logo?.proxy_url}100/100${vendorDetail?.logo?.image_path}`,
              }}
              style={{
                width: moderateScale(50),
                height: moderateScale(50),
                marginRight: moderateScale(10),
              }}
            />
          ) : (
            <View style={styles.cameraBox}>
              <Image source={imagePath.cameraRoyo} />
              <Text style={styles.addLogo}>{strings.ADD_LOGO}</Text>
            </View>
          )}
          <View style={{ flex: 1, justifyContent: 'center' }}>
            <View
              style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Text style={styles.font16Semibold}>{selectedVendor?.name}</Text>
            { getBundleId() == appIds.doortaq && <TouchableOpacity
                activeOpacity={0.9}
                onPress={updateVendorProfile}>
                <FastImage
                  source={
                    !!vendorDetail?.is_available
                      ? imagePath.icToggleon
                      : imagePath.icToggleoff
                  }
                  resizeMode='contain'
                  style={{ height: moderateScale(30), width: moderateScale(30) }}
                />
              </TouchableOpacity>
              }
            </View>
            <Text
              style={{
                fontSize: 13,
                fontFamily: fontFamily.regular,
                color: colors.blackOpacity66,
              }}>
              {vendorDetail?.address}
            </Text>
          </View>
          {/* <View style={{ flex: 1, justifyContent: 'center' }}>
            <Text style={styles.font16Semibold}>{selectedVendor?.name}</Text>
            <Text
              style={{
                fontSize: 13,
                fontFamily: fontFamily.regular,
                color: colors.blackOpacity66,
              }}>
              {vendorDetail?.address}
            </Text>
          </View> */}
          {/* <Image style={{alignSelf: 'center'}} source={imagePath.edit1Royo} /> */}
        </View>
        <View style={{ marginTop: moderateScaleVertical(22) }}>
          {data.map((val, index) => {
            if (!val) return null;
            return (
              <TouchableOpacity
                onPress={val.onPress}
                key={index}
                activeOpacity={0.7}
                style={{
                  flexDirection: 'row',
                  marginTop: index === 0 ? 0 : moderateScaleVertical(12),
                  alignItems: 'center',
                }}>
                <Image 
                  source={val.image} 
                  style={{
                    width: moderateScale(20),
                    height: moderateScale(20),
                    resizeMode: 'contain',
                  }}
                />
                <Text style={styles.font15Semibold}>{val.text}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
      <LanguageModal
        isSelectLanguageModal={isSelectLanguageModal}
        onBackdropPress={_onBackdropPress}
        _onLangSelect={_onLangSelect}
        allLangs={allLangs}
        _updateLang={_updateLang}
      />
    </WrapperContainer>
  );
};

export default RoyoAccounts;

const styles = StyleSheet.create({
  container: {
    marginBottom: moderateScaleVertical(24),
    marginHorizontal: moderateScale(16),
  },
  header: {
    flexDirection: 'row',
    padding: moderateScale(12),
    backgroundColor: '#24C3A323',
    borderRadius: moderateScale(5),
    // marginTop: moderateScaleVertical(16),
  },
  cameraBox: {
    marginRight: moderateScale(8),
    backgroundColor: colors.white,
    padding: moderateScale(12),
    alignItems: 'center',
    borderRadius: moderateScale(5),
  },
  addLogo: {
    fontFamily: fontFamily.regular,
    fontSize: textScale(10),
    color: colors.blackOpacity43,
  },
  font16Semibold: {
    fontFamily: fontFamily.semiBold,
    fontSize: 16,
    marginBottom: moderateScaleVertical(8),
    color: colors.black,
  },
  font15Semibold: {
    fontFamily: fontFamily.semiBold,
    fontSize: textScale(15),
    color: colors.blackOpacity66,
    marginLeft: moderateScale(16),
  },
});
