import { log } from "console"
// 1.export default one time
const sum = (a,b)=>{
    return a+b
}
export default sum

//2.named export many create
export const muilty = (a,b)=>{
return a*b
}

//many named export
export const looing = (...num)=>{//console.log(num);
    let sum = 0
    for(let i = 0;i<num.length;i++){ //console.log(num[i]);
    sum += num[i]
}
return sum
}