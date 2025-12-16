import React, { useState } from 'react';

function TextForm(props) {
  const [text, setText] = useState('');

  const handleUpperCase = () => {
    let newText = text.toUpperCase();
    setText(newText);
    props.showAlert("Converted to UpperCase !","Success");
  };
   const handleLowercase = () => {
    let newText = text.toLowerCase();
    setText(newText);
    props.showAlert("Converted to Lowercase  !","Success")
  };

  const handleOnChange = (e) => {
    setText(e.target.value);
  };

  const handleClearText = () => {
    setText("");
    props.showAlert("Clear the Text !!! !","Success")
  };
   const handleCopyText = () => {
    navigator.clipboard.writeText(text);
    props.showAlert("copy this text  !","Success")
    
    alert("Text copied to clipboard");
  };

   const handleremoveExtraSpaces = () => {
    let newText = text.split(/\s+/).join(" ");
    setText(newText);
    props.showAlert("Remove the white space  !","Success")
  };
  return (
    <>
    <div>
      <div className="mb-3">
        <label htmlFor="exampleFormControlTextarea1" className="form-label" style={{ backgroundColor: props.Mode === "dark" ? "white" : "#a0aea6" }}>
          {props.header}
        </label>
        <textarea
          className="form-control"
         style={{ backgroundColor: props.mode === "dark" ? "grey" : "white" ,color:props.Mode==="dark" ? "white" :"#a0aea6" }}
          id="exampleFormControlTextarea1"
          rows="3"
          value={text}
          onChange={handleOnChange}
        ></textarea>
      </div>

      <button
        type="button"
        className="btn btn-primary mx-3"
        onClick={handleUpperCase}
      >
        Convert to Uppercase
      </button>
       <button
        type="button"
        className="btn btn-primary mx-3"
        onClick={handleLowercase}
      >
        Convert to LowerCase
      </button>
       <button
        type="button"
        className="btn btn-primary mx-3"
        onClick={handleClearText}
      >
        clear Text 
      </button>
       <button
        type="button"
        className="btn btn-primary mx-3"
        onClick={handleCopyText}
      >
        Copy text 
      </button>
       <button
        type="button"
        className="btn btn-primary mx-3"
        onClick={handleremoveExtraSpaces}
      >
        Remove Extra Spaces 
      </button>
    </div>
    <div className='container my-2'> 
        <h1>Your Text summmry </h1>
        <p>{text.split(" ").length} words and {text.length} characters</p>
        <p>{0.008 * text.split("").length} minutes Read </p>
        <p>{text.length>0?text:"Enter something to preView it here"}</p>
    </div>

    </>
  );
}

export default TextForm;
