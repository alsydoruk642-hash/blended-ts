interface createUserParams {
  name: string;
  age: number;
}

// interface createUserReturn {
//   name: string;
//   age: number;
//   isAdmin: boolean;
// }

type createUserReturn = createUserParams & { isAdmin: boolean };

function createUser({ name, age }: createUserParams): createUserReturn {
  return {
    name,
    age,
    isAdmin: false,
  };
}

createUser({ name: "Alice", age: 30 });
