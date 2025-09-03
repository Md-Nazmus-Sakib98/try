getElementById: A method used to access an HTML element based on its id attribute.
getElementsByClassName: Returns a live HTMLCollection of all elements that have the specified class name
querySelector:  returns the first element that matches the given CSS selector.
**querySelectorAll : Can select multiple matching elements using powerful CSS-style selectors.

We can use document.createElement() to create a new element
Then to add the new element in a child in a parent Use methods like appendChild(), append(), or insertBefore().

Event bubbling is a behavior in the DOM event system where an event triggered on a child element "bubbles up"
and gets passed to its parent, then grandparent, and so on — all the way up to the <html> element.

Event delegation
Fewer event listeners = less memory usage and better performance, especially with many or dynamic elements.
You can handle events on elements that don’t exist yet when the listener is added (e.g., elements added later via JS).

Difference between **preventDefault() and stopPropagation()*
Both preventDefault() and stopPropagation() are commonly used in event handling
preventDefault()
Stops default browser behavior
stopPropagation()
Stops event from bubbling up the DOM

Prevent parent event listeners from firing
