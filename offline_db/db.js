import Dexie from 'dexie'

//define a database instance of the Dexie class
export const db = new Dexie ('staffDatabase')

db.version(1).stores({
    staff: 'id++, staffName, sex, age'
})

//Add crud logic

export const addStaff = async(newStaff) => {
    await db.staff.add(newStaff)
};

export const getAllStaff = async() => {
    return await db.staff.toArray();
}

export const deleteStaff = async(id) => {
    await db.staff.delete(id)
}

export const updateStaff = async(id, updatedStaff) => {
    await db.staff.update(id, updateStaff)
}

export const getStaffById = async (id) => {
   return db.staff.get(id)
}