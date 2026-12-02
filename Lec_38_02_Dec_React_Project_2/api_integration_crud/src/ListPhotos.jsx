import React from 'react'

const ListPhotos = ({ photos,delelePhoto,setEditPhoto }) => {
    // console.log(photos)

    function handleEdit(id){
        const phto= photos.find(p=>p.id==id)
        setEditPhoto(phto)
    }
    return (
        <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
            {photos.map((data) => (
                <div
                    key={data.id}
                    style={{
                        width: "200px",
                        padding: "10px",
                        border: "1px solid #ddd",
                        borderRadius: "10px",
                        boxShadow: "0 2px 6px rgba(0,0,0,0.1)"
                    }}
                >
                    <img
                        src={data?.thumbnailUrl}
                        alt={data?.title}
                        style={{ width: "100%", borderRadius: "8px" }}
                    />
                    <h4>{data?.title}</h4>
                    <button onClick={()=>handleEdit(data.id)}>Edit</button>
                    <button onClick={()=>delelePhoto(data.id)}>Delete</button>
                </div>
            ))}
        </div>
    );
}

export default ListPhotos