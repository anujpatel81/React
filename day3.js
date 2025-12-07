//1. first is comment ko hatao ,aur ise padho after that second comment...
// const element1=React.createElement("h1",{id:"first",ClassName:"anuj",style:{backgroundColor:"blue",fontSize:"30px",color:"pink"}},"Hello Coder Army")//This is complex than simple HTML tag
const element2=React.createElement("h2",{id:"second",ClassName:"anuj",style:{backgroundColor:"green",fontSize:"30px",color:"pink"}},"Hello Anuj Army")
// const element2=React.createElement("h2",{},"Hello Anuj Army")
// ReactDOM.render(element,document.getElementById('root')) it is not working propely in react18.
const Reactroot=ReactDOM.createRoot(document.getElementById('root'))//Root has been created.
// Reactroot.render(element1)//To show the HTML content on the browser then it is used.
// Reactroot.render(element2)

// How to render more than two elements at a time on browser
const div1=React.createElement('div',{},[element1,element2])
Reactroot.render(div1)
// phle ke jamane me log isi tarah code likhte the

// //2. this is second comment

