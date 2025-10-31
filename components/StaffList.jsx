import { useEffect, useState } from 'react'
import './StaffList.css'
import { getAllStaff, deleteStaff, getStaffById } from '../offline_db/db';
import { useNavigate, useParams } from 'react-router-dom';

const StaffList = ({loadList = 1, setEditedRecord}) => {

    const [staffArray, setStaffArray] = useState([])

    const getLocallyStoredStaff = async() => {

        const myStaff = await getAllStaff();

        setStaffArray(myStaff);

        console.log('staff array in staff list component: ', staffArray)

    }

    const handleDelete = async(id) => {
        await deleteStaff(id)
        await getLocallyStoredStaff()
    }

    const navigate = useNavigate()

    const handleEdit = async(id) => {
       console.log('id: ', id)
       alert(id)
       navigate(`/staff/${id}`)
    }

    useEffect(() => {
         getLocallyStoredStaff()
    }, [])

        useEffect(() => {
         getLocallyStoredStaff()
    }, [loadList])

   return(<div>
    {
        staffArray.map((staff, index) => {
            return(<ul key={index}>
                <div style={{textAlign:'left'}}>{staff?.staffName}</div>
                <div>{staff?.sex}</div>
                <div>{staff?.age}</div>
                <div><button onClick={() =>handleEdit(staff?.id)}>Edit</button></div>
                <div><button onClick={()=>handleDelete(staff.id)}>Delete</button></div>
            </ul>)
        })
    }
   </div>)
};

export default StaffList;