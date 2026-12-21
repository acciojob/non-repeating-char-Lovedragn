
function firstNonRepeatedChar(str) {
    const freq = new Map();

    for(const c of str){
        freq.set(c , (freq.get(c) || 0 ) + 1);
    }

    for(const m of freq.keys()){
        if(freq.get(m) == 1){
            return m;
        }
    }
    return -1;
}
const input = prompt("Enter a string");
alert(firstNonRepeatedChar(input)); 
