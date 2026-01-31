import { useState } from "react";

//* Create form using local State and Controlled event.
const MyForm = () => {
    const [name, setName] = useState("");

    const [score, setScore] = useState("10");

    //* Create Comments
    const [comment, setComment] = useState("");

    const handleChange = (e) => {
        setName(e.target.value);
    };

    //* Submit Function
    const handleSubmit = (e) => {
        e.preventDefault();

        //* Allow users to provide comments for score less than 5 and comments less than 10.
        if(Number(score) <= 5 && comment.length <= 10) {
            alert("Please provide comment to explain why the experience is poor.")
            return;
        }
        console.log(name);
        console.log(comment);
        
        setName(''); //* Clear the input field after the submit
        setComment('');
        setScore('10');
    }
    return(
        <div>
            <div>
                 <form onSubmit={handleSubmit}> {/* Call the Submit Function*/}
                    <fieldset>
                        <h2>Feedback Form</h2>
                        <label htmlFor="name">Enter Your Name:
                        <input
                            id="name" //* Connect label with the input.
                            type="text"
                            value={name}
                            onChange={handleChange}
                        />
                        </label>

                        {/* Create the Range */}
                        <label htmlFor="">Score: {score}🌟</label>
                        <input 
                            type="range" 
                            min="0" 
                            max="10" 
                            value={score}
                            onChange={e => setScore(e.target.value)}
                        />
                        
                        {/* Create Comment Area */}
                        <label htmlFor="comment">Comment:</label>
                        <textarea
                            id="comment"
                            value={comment}
                            onChange={e => setComment(e.target.value)}
                        />
                        <input type="submit" disabled={!name && !comment}/> {/* Disable the submit button if name is empty */}
                    </fieldset>
                </form>
            </div>
        </div>
    );
};

export default MyForm;
