import { takeEvery } from "redux-saga/effects";

function* addtodo(action:any){
    console.log('New task added:',action.payload);
}

function* removetodo(action:any){
    console.log('Task removed:',action.payload);
}

export function* todoSaga(){
    yield takeEvery("ADD_TODO",addtodo);
    yield takeEvery("REMOVE_TODO",removetodo);
}