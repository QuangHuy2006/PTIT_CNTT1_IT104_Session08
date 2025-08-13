const partialUpdate = <T, U>(obj: T, updates: Partial<U>): T | U => {
    return {...obj, ...updates};
}

const obj = {
    id: 0,
    name: "Nguen Van A",
}
const updated = partialUpdate(obj, {name: "Nguyen Van B"});
console.log(updated);
