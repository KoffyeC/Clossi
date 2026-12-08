import { removeBackground } from '@imgly/background-removal';
import { useState } from 'react';
import './BackgroundRemover.css'

function BackgroundRemover()
{
    // Stores the URL of the image being displayed
    const [image, setImage] = useState(null);

    // This state tracks whether the AI is currently processing an image.
    // Initially, its false because no image is being processed.
    const [loading, setLoading] = useState(false);

    

    /* 
     * This function retrieves the uploaded image, ocnverting it to a usable URL, and updateing the state.
     * This function uses the await keyword because removing an image's background takes time.
     */
    async function handleImageUpload(event)
    {
        // event.target refers to the HTML input element that triggered the event.

        // files contains the files selected by the user.
        // [0] selects the first file.
        const file = event.target.files[0]; 

        // stop the function if no file was selected
        if (!file) return;

        // Tell react that the background removal has started if everything has passed.
        setLoading(true);

        try { 
            // Pass the uploaded image into IMG.LY's AI model, and wait (await) untill the background is removal is complete.
            const result = await removeBackground(file);

            // The result is a Blob containing the processed image. A Blob is an object that contains raw binary data
            // Convert that Blob into a URL the browser can display.
            const imageURL = URL.createObjectURL(result);

            // Update the state with the image URL.
            // React will then re-render the component after this.
            setImage(imageURL);
        } 
        
        catch (error) {
            window.alert("Something went wrong, the background remover stopped working.", error);
        }

        // WHether the task fails or succeeds do this...
        finally {
            // Indicate that the processing has finished.
            setLoading(false);
        }
    
    }

    return(
        <>
            {/* Opens a window for selecting an image */}
            <input  className="image-input"
                    type="file" 
                    accept="image/*"
                    onChange={handleImageUpload}
                    
                    // This prevents the user from uploading another image while one is already being processed.
                    // True => Disable this feature because another photo is being processed and vice versa.
                    disabled={loading} 

            />

            
            {/* Only display the image if one is uploaded. */}
            {/* '&&' means if the left side is true, evaluate and display what's on the right.  */}  
            {image && <img className="clothing-image" src={image} alt="Uploaded clothing" />}

            {/* Let the user know that the background remover is loading */}
            {loading && <p>Removing background...</p>}
        </>
    );

}

export default BackgroundRemover