import User from "#models/user";

export class UserService {
  // Your code here
  public async getData(){}

  public async postData(data:{name:string,email:string,address:string,dob:string,mobile:string}){
    return User.create(data);
  }

  public async deletData(){}

  public async updateData(){}

}