// const dataObject = {
//     name: "Anand",
//     age: "21",
//     city: "jalandhar"
// };
// const jsonString = JSON.stringify(dataObject);
// console.log(jsonString);

const jsonString = '{"name": "anand","age":30,"city": "new york"}';
const dataObject = JSON.parse(jsonString);
console.log(dataObject);