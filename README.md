Reflection Questions:

1) event.preventDefault() stops the form from automatically reloading the page when it’s submitted. This lets me run my own validation first, display any error messages, and only continue when all the fields are valid.

2) The difference is that HTMl5 validations are built in, occur automatically and are used for a more basic purpose while Javascript validations allow you to customize them however you want, such as I did with checking for the password and allow you to control error messages. By using both you get the benefit of both by having built in validations with more complex validations that you want to check from the user.

3) I saved the username input with localStorage.setItem() then used username.value = localStorage.setItem() to load the username on page load. Some limitations are that it's not safe for passwords because it remains visible on the browser for anyone to see; it's not good for sensitive data.

4) A challenge was trying to do the validation for the password. I quite didn't know the best way to approach this but found out eventually that. I could use regular expression along with .test() method to check if the string is a match for the regex. This made sense and was a good option for the password validation. 

5) I added error messages in the <span> tags where they showed up only when the input field failed validation and cleared them when it was valid. I used fairly descriptive and concise messages to let the user know why their input response is wrong.
