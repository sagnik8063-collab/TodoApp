export const ADD_TODO="ADD_TODO";
export const REMOVE_TODO="REMOVE_TODO";

export const addtodo=(title:string)=>({
    type:ADD_TODO,
    payload:title
})

export const removetodo=(id:number)=>({
    type:REMOVE_TODO,
    payload:id
})
