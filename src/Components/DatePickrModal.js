import { Platform, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Modal from 'react-native-modal';
// import MonthPicker from 'react-native-month-year-picker';
import colors from '../styles/colors';
// import DatePicker from 'react-native-modern-datepicker';
import MonthPicker from 'react-native-month-picker';
import { moderateScaleVertical } from '../styles/responsiveSize';
const DatePickrModal = (
    {
        onBackdropPress=()=>{},
       
        showRevenueDate=false,
        showOrderDate=false,
        onChangeOrderDate=()=>{},
        onChageRevenueDate=()=>{},
        revenueDate={revenueDate},
        orderDate={orderDate}
    }
) => {
  return (
   
        <View 
          style={{
            marginBottom: Platform.OS==='ios'? moderateScaleVertical(100):0
          }}
        >
        {showRevenueDate && (
               <MonthPicker
               selectedBackgroundColor={colors.themeColor2}
               selectedDate={revenueDate}
               onMonthChange={selectedDate => onChageRevenueDate(selectedDate)}
             />
         
          )}
           {showOrderDate && (
            <MonthPicker
            selectedBackgroundColor={colors.themeColor2}
            selectedDate={orderDate}
            onMonthChange={selectedDate => onChangeOrderDate(selectedDate)}
          />
          //   <DatePicker
          //   options={{
          //       backgroundColor: colors.white,
          //       textHeaderColor: colors.themeColor2,
          //       textDefaultColor: colors.black,
          //       selectedTextColor: colors.white,
          //       mainColor:colors.themeColor2,
          //       textSecondaryColor: '#D6C7A1',
          //        borderColor:colors.themeColor2
               
          //     }}
          //   // selected={orderDate}
          //   mode="monthYear"
          //   selectorStartingYear={2000}
          //   onMonthYearChange={selectedDate => onChangeOrderDate(selectedDate)}
          // />
          )}
      
        </View>
     
  )
}

export default React.memo(DatePickrModal)

const styles = StyleSheet.create({})