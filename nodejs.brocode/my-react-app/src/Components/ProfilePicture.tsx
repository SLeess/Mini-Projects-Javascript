import imageUrl from '../assets/channels4_profile.jpg';
function ProfilePicture(){
    const handleFunction = (e) => {
      e.target.style.display = "none";
    };

    return(
      <>
        {/* 2. Use a variável importada na propriedade src */}
        <img src={imageUrl} alt="Foto de perfil" onClick={(e) => handleFunction(e)}/>
        <p>tste</p>
      </>
    );
}
export default ProfilePicture;
