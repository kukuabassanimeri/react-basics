import beb from './assets/images/beb.jpg' //* Importing from src/ 

//* using embedded assets
import rooftops from './assets/images/beb.jpg'

function ShowImage(){

//* Importing an online image
const RandImage = "https://upload.wikimedia.org/wikipedia/commons/1/17/Google-flutter-logo.png"; 
//* Online image should end in either the following: .png, .jpg, .jpeg, .svg for it to be redendered on the page.

  return(
    <div>
      <h2>Working with React assets</h2>
      <p>Implementing react assets by importing from src/ folder.</p>
      <img src={beb} alt="My beb" />
        <br />

        <p>Implementing react assets by referencing from public/ folder.</p>
      <img src="/images/abass.png" alt="Abass" width={300} style={{cursor: 'pointer'}}/>
        <br />

        <p>Importing embedded assests using rooftops. </p>
        <img src={rooftops} alt="Rooftop images" />
        <br />

        <p>Importing embedded assets using the require keyword. </p>
        <img src={require('./assets/images/beb.jpg')} alt="Using Required Keyword" /> {/* No need to import the image, just provide relative path to the image. */}
        <br />

        <p>Importing an online image</p>
        <img src={RandImage} alt="Person rowing a boat across a serene lake" />

        {/* Import video, and play it */}
        <p>loading local react video assets</p>
        <video src={require('./assets/videos/ayo.mp4')} controls={true} width={400} height={400}></video>
    </div>
  );
};


export default ShowImage;