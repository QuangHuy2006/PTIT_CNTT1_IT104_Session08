const findElement = <T>(array: T[], value: T): T | undefined => {
  for (let i of array) {
    if (typeof i === "number" && i === value) return i;
  }
  return undefined;
};
console.log(findElement([1, 2, 3, 4, 5, 6, 1], 1));
