interface UserGreeding{
    isLoggedIn?: boolean,
    username?: string,
};

function UserGreeding({isLoggedIn = false, username = "Guest"}: UserGreeding)
{

    //Or Better yet
    const welcomeMessge = <h2 className="welcome-message">
                                Welcome {username}
                          </h2>;

    const loginPrompt = <h2 className="login-prompt">
                            Please log in to continue
                        </h2>;

    return(
        isLoggedIn ? welcomeMessge : loginPrompt
    );
}

export default UserGreeding;