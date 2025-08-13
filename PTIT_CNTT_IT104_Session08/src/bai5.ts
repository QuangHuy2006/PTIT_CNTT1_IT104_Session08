const predicate = (num: number) => {
    return (num > 10);
}
const check = <T>(array: T[]): T | undefined => {
    for(let i of array){
        if(typeof i === "number" && i % 2 ==0 && predicate(i)){
            return i;
        }
    }
    return undefined;
}
console.log(check([1, 3, 5 ,12, 6]));
