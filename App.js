const parent = React.createElement("div", {id:"parent"}, React.createElement("div", {id:"child"}, [React.createElement("h1", {id:"subChild"}, " I am h1 tag"),React.createElement("h2", {id:"sibling"}, " I am h2 tag")]))//two elements as siblings

//ReactElement is an object
const heading = React.createElement("h1", {id:"heading"}, "Hello from react") //middle {} is for attributes for element
console.log('heading',parent )//give the object {
//     "type": "h1",
//     "key": null,
//     "ref": null,
//     "props": {
//         "id": "heading",
//         "children": "Hello from react"
//     },
//     "_owner": null,
//     "_store": {}
// }
const root = ReactDOM.createRoot(document.getElementById('root'))
root.render(parent) //render converts the object into browser understandable tags <h1></h1>