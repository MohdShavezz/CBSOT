import React, { useState } from 'react'

const Form = ({ addPhoto,closeModal,editPhoto,updatePhoto }) => {

    const [formData, setFormData] = useState({
        title: editPhoto?.title,
        thumbnailUrl: editPhoto?.thumbnailUrl
    })
    function handleChange(e) {
        const { name, value } = e.target

        setFormData((data) => ({
            ...data,
            [name]: value
        }))
    }

    function handleSubmit(e) {
        e.preventDefault()
        // console.log(formData)
        //insert
        if (!formData.title || !formData.thumbnailUrl) {
            alert('enter all fields')
            return
        }
        if(editPhoto?.id){
            // edit 
            updatePhoto(formData)
        }else{

            addPhoto(formData)
        }
    }
    return (
        <div style={{
            position: "fixed",
            inset: 0,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            backgroundColor: "rgba(0,0,0,0.5)"
        }}>
            <form
                onSubmit={handleSubmit}
                style={{
                    background: "white",
                    padding: "25px",
                    borderRadius: "10px",
                    width: "300px",
                    boxShadow: "0 4px 10px rgba(0,0,0,0.2)"
                }}
            >
                <h2>{editPhoto?.id?'Edit photo':'Add New Photo'}</h2>

                <input
                    type="text"
                    onChange={handleChange}
                    name="title"
                    placeholder="Enter title"
                    value={formData?.title}
                    style={{ width: "100%", padding: "8px", marginBottom: "10px", boxSizing: "border-box" }}
                />

                <input
                    type="text"
                    onChange={handleChange}
                    name="thumbnailUrl"
                    placeholder="Enter thumbnail"
                    value={formData?.thumbnailUrl}
                    style={{ width: "100%", padding: "8px", marginBottom: "10px", boxSizing: "border-box" }}
                />

                <button type="submit" style={{ padding: "8px 20px", cursor: "pointer" }}>
                    {editPhoto?.id?'Edit':'Add'}
                </button>
                <button style={{ padding: "8px 20px", cursor: "pointer" }} onClick={closeModal}>
                    Cancel
                </button>

            </form>
        </div>
    );
}

export default Form