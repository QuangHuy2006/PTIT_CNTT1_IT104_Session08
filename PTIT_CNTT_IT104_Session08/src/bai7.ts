const flatten = <T>(array: T[][]): T[] => {
    const newArray: T[] = [];
    for(const i of array){
        newArray.push(...i);
    }
    return newArray;
}
const newArray = flatten([[1,2], [3,4], [5,6]]);
console.log(newArray);
