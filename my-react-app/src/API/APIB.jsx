import React, { useEffect,useState }from 'react'
 
const Photo = () => {
    const [photos, setPhotos] = useState([ ]);// for set of array
        useEffect(()=>{
            fetch('https://picsum.photos/v2/list?page=1&limit=50')
            .then(response=> response.json())
            .then(data=> setPhotos(data))
            //.catch(error=> console.log('Error fetching posts:', error));//for error handalling
        }, []);
  return (
    <div>
      <h1>Practice for api photos</h1>
      {photos.length ==0 ? (
        <p>Loading post......</p>//for the no post message
      ) :(// slse the post is present
        <ul>
            {photos.map(photo=> (
                
                
<img src={photo.download_url} alt="" height="300" width="300"/>                
                ))}
        </ul>
      )}
    </div>
  )
}
 
export default Photo