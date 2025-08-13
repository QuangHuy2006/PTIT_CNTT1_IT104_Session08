type obj1 = {id: number};
type obj2 = {name: string};
type obj3 = obj1 & obj2;
const merge = <T, U>(obj1: T, obj2: U): T & U => {
    return {...obj1, ...obj2};
}
const result: obj3 = merge({id: 1}, {name: "huy"});
console.log(result);
