/* Event Handling in JavaScript */
1/* mouse events
1.1. click :- ye event tab me click karne par trigger hota hai
1.2. dblclick :- ye event tab me double click karne par trigger hota hai
1.3. mousedown :- ye event tab me mouse down karne par trigger hota hai
1.4. mouseup :- ye event tab me mouse up karne par trigger hota hai
1.5. mouseover:- ye event tab me hover karne par trigger hota hai
1.6. mouseout :- ye event tab me hover karne se bahar aane par trigger hota hai
1.7. oncontextmenu :- ye event tab me context menu open karne par trigger hota hai */
/* keyboard events:-jab hum keyboard par click karte hain tb humare pass koi inpute le rhe hain
     */


/* window events */
/* window events are triggered when the browser window is interacted with */

const button = document.getElementById('myButton');
const input = document.getElementById('myInput');

function eventcall() {
    alert('this are the mouse events');

}
function eventcall2() {
    alert('example of function 2');

}
const text = document.getElementById('myText');    
text.addEventListener('click', eventcall);



