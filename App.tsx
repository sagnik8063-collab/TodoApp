import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Provider } from 'react-redux'
import { store } from './src/redux/store'
import Todoscreen from './src/screens/Todoscreen'

const App = () => {
  return (
    <Provider store={store}>
      <Todoscreen/>
    </Provider>
  )
}

export default App

const styles = StyleSheet.create({})