interface CreateUser{
    id: number;
    name: string;
    age: number;
}
const partialCreateUser: Partial<CreateUser> = {};

interface Point {
    x: number;
    y: number;
}

const point: Readonly<Point> = {
    x: 10;
    y: 10;
}
interface User{
    id: number;
    name: string;
    age: number;
    email: string;
    phone: string;
    dateOfBirth: string;
}
const cloneUser: Pick<User, "id" | "name" | "age"> = {
    id: 1;
    name: "Nguyen Van A";
    age: 20;
};

const getUser: Omit<