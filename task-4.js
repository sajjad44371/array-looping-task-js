// reverse sentence 
function reverseSentence(sentence) {
    return sentence.split(" ").reverse().join(" ");
}
const statement = 'I am a hard working person';
const result = reverseSentence(statement);
console.log(result);