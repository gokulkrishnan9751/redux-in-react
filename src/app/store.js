import { configureStore } from "@reduxjs/toolkit";
import counterReducer from '../features/counterSlicer'
import  taskReducer  from "../features/taskReducer";
import formReducer from '../features/formSlicer';
import saveSlicer from '../features/saveSlicer'

export default configureStore({
    reducer: {
        counter: counterReducer,
        tasks: taskReducer,
        form: formReducer,
        save: saveSlicer
    }
})

