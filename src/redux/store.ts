import { configureStore } from "@reduxjs/toolkit";
import createSagaMiddleware from 'redux-saga';

import { todoSaga } from "./todoSaga";
import { todoReducer } from "./todoReducers";

const sagaMiddleware=createSagaMiddleware();

export const store=configureStore({
    reducer:todoReducer,
    middleware: getDefaultMiddleware=>
        getDefaultMiddleware().concat(sagaMiddleware)
})

sagaMiddleware.run(todoSaga); 