
import './UserGreeting.css'

/**
 * JSDoc comments are special comments that describe what data types your code expects.
 * @param {{isLoggedIn: boolean, username?: string }} props
 */
function UserGreeting(props)
{
    // Pull values out of props, using defaults if they weren't passed in
    const { isLoggedIn = true, username = "Guest" } = props

    // For const you use a camel-case naming convention
    const welcomeMessage = <h2 className="welcome-message">Welcome {username}!</h2>
    const loginPrompt = <h2 className="login-prompt">Please log in to continue</h2>

    /*
     * This is a ternary operator used in javascript. People typically use them over if-else statements because they are concise.
     * It essentially asks, is this statement true? If so return something. Otherwise return something else.
     * Is (props.isLoggedIn) true? If so return (<h2>Welcome...), otherwise (:), return (<h2>Please...).
    */
    return (isLoggedIn ? welcomeMessage : loginPrompt)
}

export default UserGreeting

/*
 * What is @param
 * @param describes a parameter of a function 
 * ? means the prop is optional, so it's okay to leave it out.
 * props is the parameter being described.
 */
