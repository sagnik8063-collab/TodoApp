interface Todo{
    id:number
    title:string
}

interface TodoState{
    todos:Todo[]
}

const initialState:TodoState={
    todos:[]
}

export const todoReducer=(
    state=initialState,
    action:any
): TodoState=>{
    switch(action.type)
    {
        case 'ADD_TODO':
            return{
                ...state,
                todos:[
                    ...state.todos,
                    {
                        id:Date.now(),
                        title:action.payload
                    }
                ]
            }
        
        case 'REMOVE_TODO':
            return{
                ...state,
                todos: state.todos.filter(todo=>todo.id!=action.payload)
            }

        default: return state
    }
}