// const heading= React.createElement("h1",{id:"new"},"Hello World From React Program from Namste");
//     const root2=ReactDOM.createRoot(document.getElementById("root"));
//     root2.render(heading);
const heading=React.createElement("div",
    {id:"parent"},
    React.createElement("div",{id:"child"},
   [ React.createElement("h1",{},"I am Html Tag"), React.createElement("h2",{},"I am Html tag2 Tag")]

));
const root=ReactDOM.createRoot(document.getElementById("root"));
root.render(heading);
