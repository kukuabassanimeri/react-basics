import ReactPlayer from "react-player";
function VideoPlay(){
    const vidUrl = 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4';
    return(

        <div>
            <h2>Showcasing React Video</h2>
            <ReactPlayer 
                url={vidUrl}
                controls={true} 
                playing={false}
            />
        </div>
    );
};

export default VideoPlay;