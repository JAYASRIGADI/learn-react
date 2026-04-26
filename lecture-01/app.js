// create a react element using createElement method
//createElement takes three arguments
//1. type of element
//2. props (attributes)
//3. children (content inside the element)
//overall react element is a javascript object which is then converted to html by reactDOM
const parent = React.createElement("div", {id: "parent"}, 
    React.createElement("div", {id: "child"},
     [React.createElement("h1", {}, "This is a  child heading"),React.createElement("h2", {}, "this is a child subheading")]),
      React.createElement("div", {id: "parent2"},
     [React.createElement("h1", {}, "This is a  child heading"),React.createElement("h2", {}, "this is a child subheading")])
);
// const parent_2 = 
//     React.createElement("div", {id: "parent2"},
//      [React.createElement("h1", {}, "This is a  child heading"),React.createElement("h2", {}, "this is a child subheading")]);

//render the react element to the DOM
//root is the reference to the DOM element where we want to render our react element.
const root =  ReactDOM.createRoot(document.getElementById("root"));
//Render is the method which takes react element and renders it to the DOM.
root.render(parent);
