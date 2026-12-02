import React, { useEffect, useState } from 'react'
import ListPhotos from './ListPhotos'
import Form from './Form'

const App = () => {
  const [photos, setPhotos] = useState([])
  const [isModalActive, setIsModalActivce] = useState(false)
  const [editPhoto, setEditPhoto] = useState({})

  async function getPhotos() {
    const res = await fetch('https://jsonplaceholder.typicode.com/photos')
    // console.log(res)
    const data = await res.json()
    // console.log(data)
    setPhotos(data.slice(0, 5))
  }

  useEffect(() => {
    getPhotos()
  }, [])

  function addPhoto(data) {

    data.id = photos.length + 1
    setPhotos((ph) => ([
      data, ...ph
    ]))
    setIsModalActivce(false)
  }

  function updatePhoto(updatedData){
    updatedData.id= editPhoto.id
    const ind=photos.findIndex(p=>p.id==editPhoto.id)
    photos.splice(ind,1,updatedData)
    setPhotos(photos)
    setEditPhoto({})
  }

  function delelePhoto(id) {
    const phs = photos.filter(p => p.id != id)
    setPhotos(phs)
  }

  function closeModal() {
    setIsModalActivce(false)
    setEditPhoto({})
  }

  return (
    <div>
      <h2>Album</h2>
      <button onClick={() => setIsModalActivce(true)}>Add</button>
      {
        isModalActive && <Form addPhoto={addPhoto} closeModal={closeModal} />
      }
      {
        editPhoto.id && <Form
          closeModal={closeModal}
          editPhoto={editPhoto}
          updatePhoto={updatePhoto}
        />
      }
      <br />
      <br />
      <ListPhotos
        photos={photos}
        delelePhoto={delelePhoto}
        setEditPhoto={setEditPhoto}
      />
    </div>
  )
}

export default App