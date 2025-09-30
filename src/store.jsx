import {legacy_createStore as createStore } from "redux";

const reducer=(state=0,action)=>{
    switch(action.type){
        case 'addToCart':return state+1;
        case 'removeToCart':return state-1;
        default:return state;
    }
}
export const store=createStore(reducer);