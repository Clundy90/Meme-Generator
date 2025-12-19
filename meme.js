const form = document.querySelector("#memeForm");
const results = document.querySelector("#results");

//make a function to make the meme using the user's input

function makeMeme(imageUrl, topText, bottomText) {
  // Create the main container div to hold the meme
  const newMeme = document.createElement("div");
  newMeme.classList.add("meme"); // Add class for styling later

  //reference the picture
  const picture = document.createElement("img");
  picture.classList.add("picture"); //add class for syling
  picture.src = imageUrl;

  // top text
  const topTextElement = document.createElement("div");
  topTextElement.classList.add("top-text"); // Add class for styling
  topTextElement.innerText = topText.toUpperCase(); //make uppercase as shown in demo

  // bottom text
  const bottomTextElement = document.createElement("div");
  bottomTextElement.classList.add("bottom-text"); // Add class for styling
  bottomTextElement.innerText = bottomText.toUpperCase(); //make uppercase

  // remove button
  const removeButton = document.createElement("button");
  removeButton.innerText = "X";
  removeButton.classList.add("remove-btn"); // Add class for styling

  // event listener to remove the entire container if clicked
  removeButton.addEventListener("click", function (e) {
    // e.target is the button; parentNode is the 'newMeme' div
    e.target.parentNode.remove(); //or couldve used this
  });
  //put it all together and return
  newMeme.append(removeButton);
  newMeme.append(topTextElement);
  newMeme.append(picture);
  newMeme.append(bottomTextElement);

  return newMeme;
}

// const myImageURL = document.getElementById("imageUrl")
// myImageURL.addEventListener("change, funtion(e) {
// const submitButton = document.getElementById(submitButton);
// if (!target)
// )

// if(!imageUrl.Url.startsWith("https://") || !imageUrl.startsWith("http://")) {
//   const submitButton = document.getElementById()
// }

function formSubmission(event) {
  event.preventDefault(); //prevent default behavior of form of reloading the page
  //define the inputs
  const imageUrl = document.querySelector("#imageUrl").value;
  const topText = document.querySelector("#topText").value;
  const bottomText = document.querySelector("#bottomText").value;

  const finalResult = makeMeme(imageUrl, topText, bottomText); //use function

  results.append(finalResult); //append final result to the results section on html

  form.reset(); //clear the form after it is submitted
}

form.addEventListener("submit", formSubmission);
