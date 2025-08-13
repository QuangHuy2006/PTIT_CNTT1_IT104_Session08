function condition<T>(value: T){
    return value;
}
const condition2 = condition<boolean>(false);
if (condition2) console.log("Xin chao");
else console.log("Tam biet");
