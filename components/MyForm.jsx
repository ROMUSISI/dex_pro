import './MyForm.css'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import Dexie from 'dexie'
import { addStaff, getAllStaff, updateStaff } from '../offline_db/db'
import { useState } from 'react'

const MyForm = ({refreshList, editedRecord}) => {

    //Add state to toggle form between edit and delete
    const [edit, setEdit] = useState(false);

    const initialValues = editedRecord || {
        staffName: '',
        age: 0,
        sex: ""
    }

    const onSubmitHandler = async(values, editedRecord) => {
        console.log(values);
        !editedRecord ? await addStaff(values) : await updateStaff(editedRecord.id, values);
        formik.handleReset();
        alert('Staff was successifully added')
        const staffArray = await getAllStaff();
        console.log('Staff list:', staffArray)
        refreshList()
    }

    const validationSchema = Yup.object({
    staffName: Yup.string()
      .min(2, 'Name must be at least 2 characters')
      .required('Staff name is required'),

    age: Yup.number()
      .typeError('Age must be a number')
      .positive('Age must be positive')
      .integer('Age must be an integer')
      .required('Age is required'),

    sex: Yup.string()
      .oneOf(['male', 'female', 'other'], 'Sex must be male, female, or other')
      .required('Sex is required')
  })

  const formik = useFormik({
    validationSchema,
    initialValues,
    onSubmit: (values) => onSubmitHandler(values)
});

//Create an instance of the Dexie class and in doing so you define the database
const db = new Dexie('staffDatabase');

    return(
        <div className="component-wrapper">
            <div className="form-title">Staff registration form</div>
            <form 
                className="staff-form"
                onSubmit={formik.handleSubmit}
            >
                <input 
                    type="text"
                    placeholder="Enter name"
                    className="my-input"
                    name= "staffName"
                    value={formik.values.staffName}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                />

                <input 
                    type="number"
                    placeholder="Enter age"
                    className="my-input"
                    name = "age"
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    value={formik.values.age}

                    
                />

                <input 
                    type="text"
                    placeholder="Enter sex"
                    className="my-input"
                    name = "sex"
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    value={formik.values.sex}
                    
                />


                <button 
                    className='my-button'
                    type='submit'
                >{!edit ? 'Submit' : 'Update'}</button>
            </form>
        </div>
    )
}

export default MyForm