import create from "./http-service";

export interface User {
  id: number;
  name: string;
}

// export default {
//     getAllUser: () => userHttpService.getAll(),

//     deleteUser: (id: number) => userHttpService.delete(id),
//     updateUser: (user: User) =>  userHttpService.update(user)
// }

export default  create('/users');