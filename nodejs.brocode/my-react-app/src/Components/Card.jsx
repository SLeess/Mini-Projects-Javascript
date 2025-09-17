import profilePic from '../assets/channels4_profile.jpg';

function Card()
{
    return(
        <div className="card">
            <img className='card-image' id='profilePic' src={profilePic} alt="Profile picture" />
            <h2>SLeess</h2>
            <p>I make softwares and play gm</p>
        </div>
    );
}

export default Card;