//********Parent ********************/
// div
//  div
//      h1
//      h2
//  div
// div

const parent = React.createElement(
  "div",
  { id: "parent" },
  React.createElement("div", { id: "child" }, [
    React.createElement(
      "h1",
      { id: "text" },
      "This is text tag h1 from child i.e nested div"
    ),
    React.createElement(
      "h1",
      { id: "text" },
      "This is text tag h2 from child, sibling of h1 "
    ),
  ])
);

//********Parent with sibling ********************/
// div
//  div
//      h1
//      h2
//  div
//  div
//      h1
//      h2
//  div
// div

const parentWithSibling = React.createElement("div", { id: "parent" }, [
  React.createElement("div", { id: "child" }, [
    React.createElement(
      "h1",
      { id: "text" },
      "This is text tag h1 from child i.e nested div"
    ),
    React.createElement(
      "h1",
      { id: "text" },
      "This is text tag h2 from child, sibling of h1 "
    ),
  ]),
  React.createElement("div", { id: "child2" }, [
    React.createElement(
      "h1",
      { id: "text" },
      "This is text tag h1 from child2 i.e nested div"
    ),
    React.createElement(
      "h1",
      { id: "text" },
      "This is text tag h2 from child2, sibling of h1 "
    ),
  ]),
]);

const heading = React.createElement(
  "h1",
  { id: "heading_text", xyz: "abc" },
  "Hello world from React!"
);

/*  ReactElement(Object) ==>____converts to_______==> HTML(Browser Understands)  */

// Third argument of React createElement is children, it can be string for text, react  createElement for html element,
//  we can use array of createElement to have siblings of elements

console.log(parentWithSibling); // object

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(parentWithSibling);
